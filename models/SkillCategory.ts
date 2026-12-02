import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const skillSchema = new Schema(
  {
    key: { type: String, required: true, trim: true, maxlength: 120 },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    order: { type: Number, required: true, default: 0, min: 0 },
  },
  { _id: true },
);

const skillCategorySchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    order: { type: Number, required: true, default: 0, min: 0 },
    skills: { type: [skillSchema], default: [] },
  },
  { timestamps: true, strict: true },
);
skillCategorySchema.index({ order: 1 });

export type ISkillCategory = InferSchemaType<typeof skillCategorySchema>;
export const SkillCategoryModel: Model<ISkillCategory> =
  (mongoose.models.SkillCategory as Model<ISkillCategory> | undefined) ??
  mongoose.model<ISkillCategory>("SkillCategory", skillCategorySchema);
