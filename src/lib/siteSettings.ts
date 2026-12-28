import dbConnect from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";

export interface SiteSettingsDTO {
  studyVisible: boolean;
}

export async function getSiteSettings(): Promise<SiteSettingsDTO> {
  await dbConnect();
  const doc = await SiteSettings.findOne({ key: "global" })
    .select("studyVisible")
    .lean<{ studyVisible?: boolean } | null>();

  return {
    studyVisible: Boolean(doc?.studyVisible),
  };
}

export async function isStudyVisible(): Promise<boolean> {
  const settings = await getSiteSettings();
  return settings.studyVisible;
}

export async function setStudyVisible(studyVisible: boolean): Promise<SiteSettingsDTO> {
  await dbConnect();
  const updated = await SiteSettings.findOneAndUpdate(
    { key: "global" },
    { $set: { studyVisible } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )
    .select("studyVisible")
    .lean<{ studyVisible?: boolean } | null>();

  return {
    studyVisible: Boolean(updated?.studyVisible),
  };
}
