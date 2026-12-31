import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  order?: number;
}

const projectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tech: { type: [String], required: true },
    image: { type: String, required: true },
    link: { type: String, default: '#' },
    // No default: MongoDB sorts missing values first, so new projects land on top.
    order: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', projectSchema);
