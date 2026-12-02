import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const projectSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    title: { type: String, required: true, trim: true, maxlength: 180 },
    description: { type: String, required: true, trim: true, maxlength: 5000 },
    role: { type: String, trim: true, maxlength: 180 },
    impact: { type: String, trim: true, maxlength: 1000 },
    techTags: { type: [{ type: String, trim: true, maxlength: 80 }], default: [] },
    features: { type: [{ type: String, trim: true, maxlength: 500 }], default: [] },
    liveUrl: { type: String, trim: true, maxlength: 2048 },
    githubUrl: { type: String, trim: true, maxlength: 2048 },
    imageUrl: { type: String, trim: true, maxlength: 2048 },
    imagePublicId: { type: String, select: false, default: "" },
    featured: { type: Boolean, default: false },
    order: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true, strict: true },
);
projectSchema.index({ order: 1 });

export type IProject = InferSchemaType<typeof projectSchema>;
export const ProjectModel: Model<IProject> =
  (mongoose.models.Project as Model<IProject> | undefined) ??
  mongoose.model<IProject>("Project", projectSchema);
