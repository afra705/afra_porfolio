import { model, models, Schema, type Model } from "mongoose";

export const CONTENT_STATUSES = ["draft", "published"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

export const SKILL_STATUSES = ["established", "learning"] as const;
export type SkillStatus = (typeof SKILL_STATUSES)[number];

export const SERVICE_ICONS = ["code", "trend"] as const;
export type ServiceIconName = (typeof SERVICE_ICONS)[number];

export const SOCIAL_PLATFORMS = [
  "github",
  "linkedin",
  "facebook",
  "twitter",
] as const;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export const MESSAGE_STATUSES = ["new", "read", "archived"] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const HTTP_URL_PATTERN = /^https?:\/\/[^\s]+$/;
export const ASSET_URL_PATTERN = /^(?:https?:\/\/[^\s]+|\/[^\s]*)$/;

export interface Timestamps {
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Asset {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export function requiredMessage(message: string): [boolean, string] {
  return [true, message];
}

export function maxLengthMessage(length: number, message: string): [number, string] {
  return [length, message];
}

export function minValueMessage(value: number, message: string): [number, string] {
  return [value, message];
}

export const assetSchema = new Schema<Asset>(
  {
    url: {
      type: String,
      required: requiredMessage("Asset URL is required."),
      trim: true,
      maxlength: maxLengthMessage(2048, "Asset URL cannot exceed 2048 characters."),
      match: [ASSET_URL_PATTERN, "Asset URL must be absolute or root-relative."],
    },
    publicId: {
      type: String,
      default: "",
      trim: true,
      maxlength: maxLengthMessage(
        512,
        "Asset public id cannot exceed 512 characters.",
      ),
    },
    width: {
      type: Number,
      min: minValueMessage(0, "Asset width cannot be negative."),
    },
    height: {
      type: Number,
      min: minValueMessage(0, "Asset height cannot be negative."),
    },
    format: {
      type: String,
      trim: true,
      maxlength: maxLengthMessage(20, "Asset format cannot exceed 20 characters."),
    },
    bytes: {
      type: Number,
      min: minValueMessage(0, "Asset size cannot be negative."),
    },
  },
  { _id: false, versionKey: false },
);

/** Common schema options for every collection. */
export const modelOptions = {
  timestamps: true,
  versionKey: false as const,
  strict: "throw" as const,
};

/** Singleton documents (`profile`, `resume`) use one fixed key. */
export const singletonKeyField = {
  type: String,
  required: requiredMessage("Singleton key is required."),
  enum: ["main"],
  default: "main" as const,
  trim: true,
};

export const contentStatusField = {
  type: String,
  required: true,
  enum: [...CONTENT_STATUSES],
  default: "draft" as const,
};

export const orderField = {
  type: Number,
  default: 0,
  min: minValueMessage(0, "Order cannot be negative."),
};

export const publishedAtField = {
  type: Date,
  default: null,
};

export const slugField = {
  type: String,
  required: requiredMessage("Slug is required."),
  unique: true,
  trim: true,
  lowercase: true,
  maxlength: maxLengthMessage(120, "Slug cannot exceed 120 characters."),
  validate: {
    validator: (value: string) => SLUG_PATTERN.test(value),
    message: "Slug must be lowercase kebab-case (letters, numbers and hyphens).",
  },
};

export const optionalHttpUrlValidator = {
  validator: (value: string) => value === "" || HTTP_URL_PATTERN.test(value),
  message: "URL must be empty or start with http:// or https://.",
};

export function maxItemsValidator(max: number, label: string) {
  return {
    validator: (value: string[]) => value.length <= max,
    message: `${label} cannot contain more than ${max} items.`,
  };
}

export function maxItemLengthValidator(max: number, label: string) {
  return {
    validator: (value: string[]) =>
      value.every((item) => item.trim().length > 0 && item.length <= max),
    message: `${label} items must be non-empty and at most ${max} characters.`,
  };
}

/**
 * Reuse a model during development instead of compiling it again on every HMR
 * reload. Mongoose throws `OverwriteModelError` otherwise.
 */
export function getModel<T>(
  name: string,
  schema: Schema<T>,
  collection: string,
): Model<T> {
  const existing = models[name] as Model<T> | undefined;
  return existing ?? model<T>(name, schema, collection);
}
