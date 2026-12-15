import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../src/models/User.js';
import Project from '../src/models/Project.js';

process.env.JWT_SECRET = 'test-secret-for-ci-only';
const { default: app } = await import('../src/app.js');

// Stub database calls so the tests run without MongoDB.
const users = {
  u1: { id: 'u1', name: 'Regular', email: 'user@test.com', role: 'user' },
  a1: { id: 'a1', name: 'Admin', email: 'admin@test.com', role: 'admin' }
};
const originals = {};
before(async () => {
  const hash = await bcrypt.hash('correct-password', 4);
  Object.assign(originals, { findById: User.findById, findOne: User.findOne, exists: User.exists, create: User.create, pCreate: Project.create });
  User.findById = async (id) => users[id] || null;
  User.findOne = () => ({ select: async () => ({ ...users.u1, password: hash }) });
  User.exists = async ({ email }) => email === 'user@test.com';
  User.create = async (doc) => ({ id: 'new', ...doc });
  Project.create = async (doc) => ({ _id: 'p1', ...doc });
});
after(() => {
  Object.assign(User, { findById: originals.findById, findOne: originals.findOne, exists: originals.exists, create: originals.create });
  Project.create = originals.pCreate;
});
const token = (id) => jwt.sign({ sub: id }, process.env.JWT_SECRET);

test('health endpoint responds', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
});
test('signup rejects short passwords', async () => {
  const res = await request(app).post('/api/auth/signup').send({ name: 'A', email: 'a@b.com', password: '123' });
  assert.equal(res.status, 400);
});
test('signup rejects duplicate email', async () => {
  const res = await request(app).post('/api/auth/signup').send({ name: 'A', email: 'user@test.com', password: 'longenough1' });
  assert.equal(res.status, 409);
});
test('signup creates a user-role account and never returns the password', async () => {
  const res = await request(app).post('/api/auth/signup').send({ name: 'New', email: 'new@test.com', password: 'longenough1' });
  assert.equal(res.status, 201);
  assert.equal(res.body.user.role, 'user');
  assert.equal(res.body.user.password, undefined);
});
test('signin with wrong password is rejected', async () => {
  const res = await request(app).post('/api/auth/signin').send({ email: 'user@test.com', password: 'wrong' });
  assert.equal(res.status, 401);
});
test('signin with correct password returns a JWT', async () => {
  const res = await request(app).post('/api/auth/signin').send({ email: 'user@test.com', password: 'correct-password' });
  assert.equal(res.status, 200);
  assert.ok(jwt.verify(res.body.token, process.env.JWT_SECRET));
});
test('creating a project without a token returns 401', async () => {
  const res = await request(app).post('/api/projects').send({ title: 'X' });
  assert.equal(res.status, 401);
});
test('regular user cannot create a project (403)', async () => {
  const res = await request(app).post('/api/projects').set('Authorization', `Bearer ${token('u1')}`).send({ title: 'X' });
  assert.equal(res.status, 403);
});
test('admin can create a project (201)', async () => {
  const res = await request(app).post('/api/projects').set('Authorization', `Bearer ${token('a1')}`).send({ title: 'X' });
  assert.equal(res.status, 201);
});
