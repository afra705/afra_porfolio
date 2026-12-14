import { Schema } from "mongoose";

import {
  getModel,
  HTTP_URL_PATTERN,
  modelOptions,
  orderField,
  SOCIAL_PLATFORMS,
  type SocialPlatform,
  type Timestamps,
} from "./common";

export interface SocialLinkAttrs extends Timestamps {
  platform: SocialPlatform;
  label: string;
  url: string;
  visible: boolean;
  order: number;
}

const SocialLinkSchema = new Schema<SocialLinkAttrs>(
  {
    platform: {
      type: String,
      required: [true, "Social platform is required."],
      enum: [...SOCIAL_PLATFORMS],
      unique: true,
    },
    label: {
      type: String,
      required: [true, "Social label is required."],
      trim: true,
      maxlength: [80, "Social label cannot exceed 80 characters."],
    },
    url: {
      type: String,
      required: [true, "Social URL is required."],
      trim: true,
      maxlength: [1000, "Social URL cannot exceed 1000 characters."],
      match: [HTTP_URL_PATTERN, "Social URL must start with http:// or https://."],
    },
    visible: { type: Boolean, default: true },
    order: orderField,
  },
  modelOptions,
);

SocialLinkSchema.index({ visible: 1, order: 1 });

export const SocialLinkModel = getModel<SocialLinkAttrs>(
  "SocialLink",
  SocialLinkSchema,
  "socialLinks",
);
