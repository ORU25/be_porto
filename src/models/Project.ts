import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
}

const projectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tech: { type: [String], required: true },
    image: { type: String, required: true },
    link: { type: String, default: '#' },
  },
  { timestamps: true }
);

export default mongoose.model<IProject>('Project', projectSchema);
