import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const settingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main", immutable: true },
    siteTitle: { type: String, required: true, trim: true, maxlength: 160 },
    metaDescription: { type: String, required: true, trim: true, maxlength: 320 },
    ogImageUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    ogImagePublicId: { type: String, select: false, default: "" },
    availableForWork: { type: Boolean, required: true, default: false },
    themePreference: {
      type: String,
      enum: ["light", "dark", "system"],
      required: true,
      default: "light",
    },
  },
  { timestamps: true, strict: true },
);

export type ISiteSettings = InferSchemaType<typeof settingsSchema>;
export const SiteSettingsModel: Model<ISiteSettings> =
  (mongoose.models.SiteSettings as Model<ISiteSettings> | undefined) ??
  mongoose.model<ISiteSettings>("SiteSettings", settingsSchema);
