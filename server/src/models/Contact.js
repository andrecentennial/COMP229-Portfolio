import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  firstname: { type: String, required: true, trim: true, maxlength: 60 },
  lastname: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 }
}, { timestamps: true });
export default mongoose.model('Contact', schema, 'contacts');