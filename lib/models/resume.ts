import { Schema } from "mongoose";

import {
  assetSchema,
  getModel,
  modelOptions,
  singletonKeyField,
  type Asset,
  type Timestamps,
} from "./common";

export interface ResumeAttrs extends Timestamps {
  key: string;
  available: boolean;
  asset?: Asset;
  originalName: string;
}

const ResumeSchema = new Schema<ResumeAttrs>(
  {
    key: { ...singletonKeyField, unique: true },
    available: { type: Boolean, default: false },
    asset: { type: assetSchema, required: false },
    originalName: {
      type: String,
      default: "",
      trim: true,
      maxlength: [255, "Resume filename cannot exceed 255 characters."],
    },
  },
  modelOptions,
);

ResumeSchema.pre("validate", function validateResumeAsset() {
  if (this.available && !this.asset?.url) {
    this.invalidate(
      "asset",
      "A resume asset is required when the resume is available.",
    );
  }
});

export const ResumeModel = getModel<ResumeAttrs>(
  "Resume",
  ResumeSchema,
  "resumes",
);
