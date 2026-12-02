import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const strengthSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    text: { type: String, required: true, trim: true, maxlength: 500 },
    order: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true, strict: true },
);
strengthSchema.index({ order: 1 });

export type IStrength = InferSchemaType<typeof strengthSchema>;
export const StrengthModel: Model<IStrength> =
  (mongoose.models.Strength as Model<IStrength> | undefined) ??
  mongoose.model<IStrength>("Strength", strengthSchema);
