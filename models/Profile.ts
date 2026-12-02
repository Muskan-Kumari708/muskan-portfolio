import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const statSchema = new Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 120 },
    value: { type: String, required: true, trim: true, maxlength: 80 },
  },
  { _id: false },
);

const profileSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main", immutable: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    role: { type: String, required: true, trim: true, maxlength: 160 },
    summary: { type: String, required: true, trim: true, maxlength: 5000 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    location: { type: String, required: true, trim: true, maxlength: 180 },
    linkedinUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    githubUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    resumeUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    imageUrl: { type: String, trim: true, maxlength: 2048, default: "" },
    imagePublicId: { type: String, select: false, default: "" },
    resumePublicId: { type: String, select: false, default: "" },
    stats: { type: [statSchema], default: [] },
  },
  { timestamps: true, strict: true },
);

export type IProfile = InferSchemaType<typeof profileSchema>;
export const ProfileModel: Model<IProfile> =
  (mongoose.models.Profile as Model<IProfile> | undefined) ??
  mongoose.model<IProfile>("Profile", profileSchema);
