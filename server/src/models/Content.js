import mongoose from 'mongoose';

// Singleton document holding every editable detail of the invitation.
const ContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false }
);

export default mongoose.model('Content', ContentSchema);
