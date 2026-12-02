import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const educationSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    degree: { type: String, required: true, trim: true, maxlength: 180 },
    institution: { type: String, required: true, trim: true, maxlength: 240 },
    affiliation: { type: String, trim: true, maxlength: 240 },
    startYear: { type: Number, required: true, min: 1900, max: 2200 },
    endYear: { type: Number, required: true, min: 1900, max: 2200 },
    description: { type: String, trim: true, maxlength: 2000 },
    order: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true, strict: true },
);
educationSchema.index({ order: 1 });

export type IEducation = InferSchemaType<typeof educationSchema>;
export const EducationModel: Model<IEducation> =
  (mongoose.models.Education as Model<IEducation> | undefined) ??
  mongoose.model<IEducation>("Education", educationSchema);
