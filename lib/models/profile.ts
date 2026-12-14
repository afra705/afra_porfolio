import { Schema } from "mongoose";

import {
  assetSchema,
  getModel,
  modelOptions,
  singletonKeyField,
  type Asset,
  type Timestamps,
} from "./common";

export interface ProfileAttrs extends Timestamps {
  key: string;
  name: string;
  initials: string;
  role: string;
  tagline: string;
  intro: string;
  email: string;
  phone: string;
  whatsapp: string;
  profileImage: Asset;
  about: string[];
  hobbies: string[];
  published: boolean;
}

const ProfileSchema = new Schema<ProfileAttrs>(
  {
    key: { ...singletonKeyField, unique: true },
    name: {
      type: String,
      required: [true, "Profile name is required."],
      trim: true,
      maxlength: [100, "Profile name cannot exceed 100 characters."],
    },
    initials: {
      type: String,
      required: [true, "Profile initials are required."],
      trim: true,
      uppercase: true,
      maxlength: [8, "Profile initials cannot exceed 8 characters."],
    },
    role: {
      type: String,
      required: [true, "Profile role is required."],
      trim: true,
      maxlength: [120, "Profile role cannot exceed 120 characters."],
    },
    tagline: {
      type: String,
      required: [true, "Profile tagline is required."],
      trim: true,
      maxlength: [200, "Profile tagline cannot exceed 200 characters."],
    },
    intro: {
      type: String,
      required: [true, "Profile intro is required."],
      trim: true,
      maxlength: [1000, "Profile intro cannot exceed 1000 characters."],
    },
    email: {
      type: String,
      required: [true, "Profile email is required."],
      trim: true,
      lowercase: true,
      maxlength: [254, "Profile email cannot exceed 254 characters."],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Profile email must be valid."],
    },
    phone: {
      type: String,
      default: "",
      trim: true,
      maxlength: [30, "Profile phone cannot exceed 30 characters."],
      match: [/^[+\d\s()-]*$/, "Profile phone contains invalid characters."],
    },
    whatsapp: {
      type: String,
      default: "",
      trim: true,
      maxlength: [30, "Profile WhatsApp number cannot exceed 30 characters."],
      match: [/^\d*$/, "Profile WhatsApp number must contain digits only."],
    },
    profileImage: {
      type: assetSchema,
      required: [true, "Profile image is required."],
    },
    about: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (value: string[]) => value.length <= 20,
          message: "About cannot contain more than 20 paragraphs.",
        },
        {
          validator: (value: string[]) =>
            value.every((item) => item.trim().length > 0 && item.length <= 2000),
          message: "About paragraphs must be non-empty and at most 2000 characters.",
        },
      ],
    },
    hobbies: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (value: string[]) => value.length <= 20,
          message: "Hobbies cannot contain more than 20 items.",
        },
        {
          validator: (value: string[]) =>
            value.every((item) => item.trim().length > 0 && item.length <= 80),
          message: "Hobbies must be non-empty and at most 80 characters.",
        },
      ],
    },
    published: { type: Boolean, default: true },
  },
  modelOptions,
);

ProfileSchema.index({ published: 1 });

export const ProfileModel = getModel<ProfileAttrs>(
  "Profile",
  ProfileSchema,
  "profiles",
);
