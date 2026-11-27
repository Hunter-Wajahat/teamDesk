import mongoose from 'mongoose';
const { Schema } = mongoose;

const adminSchema = new Schema({
  name: String,
  role: String,
  department: String,
  signatureType: String,
  admin: Boolean
});

const admindb = mongoose.model('admin', adminSchema);

export default admindb;