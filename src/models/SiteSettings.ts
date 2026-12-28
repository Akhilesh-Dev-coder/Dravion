import { Schema, model, models, Document } from "mongoose";

export interface ISiteSettings extends Document {
  key: string;
  studyVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "global" },
    studyVisible: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

const SiteSettings =
  models.SiteSettings || model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

export default SiteSettings;
