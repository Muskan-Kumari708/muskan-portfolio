import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const achievementSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    text: { type: String, required: true, trim: true, maxlength: 1000 },
    order: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true, strict: true },
);
achievementSchema.index({ order: 1 });

export type IAchievement = InferSchemaType<typeof achievementSchema>;
export const AchievementModel: Model<IAchievement> =
  (mongoose.models.Achievement as Model<IAchievement> | undefined) ??
  mongoose.model<IAchievement>("Achievement", achievementSchema);
