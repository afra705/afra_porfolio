import { Schema } from "mongoose";

import {
  assetSchema,
  contentStatusField,
  getModel,
  maxItemLengthValidator,
  maxItemsValidator,
  modelOptions,
  orderField,
  publishedAtField,
  slugField,
  type Asset,
  type ContentStatus,
  type Timestamps,
} from "./common";

export interface DesignAttrs extends Timestamps {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: Asset;
  tags: string[];
  status: ContentStatus;
  order: number;
  publishedAt?: Date | null;
}

const DesignSchema = new Schema<DesignAttrs>(
  {
    slug: slugField,
    title: {
      type: String,
      required: [true, "Design title is required."],
      trim: true,
      maxlength: [120, "Design title cannot exceed 120 characters."],
    },
    category: {
      type: String,
      required: [true, "Design category is required."],
      trim: true,
      maxlength: [80, "Design category cannot exceed 80 characters."],
    },
    description: {
      type: String,
      required: [true, "Design description is required."],
      trim: true,
      maxlength: [1000, "Design description cannot exceed 1000 characters."],
    },
    image: {
      type: assetSchema,
      required: [true, "Design image is required."],
      validate: {
        validator: (value: Asset) =>
          typeof value.width === "number" && typeof value.height === "number",
        message: "Design image width and height are required.",
      },
    },
    tags: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(12, "Design tags"),
        maxItemLengthValidator(40, "Design tags"),
      ],
    },
    status: contentStatusField,
    order: orderField,
    publishedAt: publishedAtField,
  },
  modelOptions,
);

DesignSchema.pre("save", function setPublishedAt() {
  if (this.status === "published" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

DesignSchema.index({ status: 1, order: 1 });
DesignSchema.index({ category: 1, status: 1 });
DesignSchema.index({ publishedAt: -1 });

export const DesignModel = getModel<DesignAttrs>(
  "Design",
  DesignSchema,
  "designs",
);
