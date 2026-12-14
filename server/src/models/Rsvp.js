import mongoose from 'mongoose';

const RsvpSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160, default: '' },
    attending: { type: String, enum: ['yes', 'no'], required: true },
    guests: { type: Number, min: 0, max: 50, default: 1 },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    language: { type: String, enum: ['en', 'te'], default: 'en' },
  },
  { timestamps: true }
);

export default mongoose.model('Rsvp', RsvpSchema);
