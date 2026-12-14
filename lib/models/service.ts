import { Schema } from "mongoose";

import {
  contentStatusField,
  getModel,
  maxItemLengthValidator,
  maxItemsValidator,
  modelOptions,
  orderField,
  SERVICE_ICONS,
  slugField,
  type ContentStatus,
  type ServiceIconName,
  type Timestamps,
} from "./common";

export interface ServiceAttrs extends Timestamps {
  slug: string;
  icon: ServiceIconName;
  title: string;
  formValue: string;
  cta: string;
  description: string;
  highlights: string[];
  status: ContentStatus;
  order: number;
}

const ServiceSchema = new Schema<ServiceAttrs>(
  {
    slug: slugField,
    icon: {
      type: String,
      required: [true, "Service icon is required."],
      enum: [...SERVICE_ICONS],
    },
    title: {
      type: String,
      required: [true, "Service title is required."],
      trim: true,
      maxlength: [120, "Service title cannot exceed 120 characters."],
    },
    formValue: {
      type: String,
      required: [true, "Service form value is required."],
      trim: true,
      maxlength: [80, "Service form value cannot exceed 80 characters."],
    },
    cta: {
      type: String,
      required: [true, "Service CTA is required."],
      trim: true,
      maxlength: [80, "Service CTA cannot exceed 80 characters."],
    },
    description: {
      type: String,
      required: [true, "Service description is required."],
      trim: true,
      maxlength: [1000, "Service description cannot exceed 1000 characters."],
    },
    highlights: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(20, "Service highlights"),
        maxItemLengthValidator(200, "Service highlights"),
      ],
    },
    status: contentStatusField,
    order: orderField,
  },
  modelOptions,
);

ServiceSchema.index({ status: 1, order: 1 });
ServiceSchema.index({ icon: 1, status: 1 });

export const ServiceModel = getModel<ServiceAttrs>(
  "Service",
  ServiceSchema,
  "services",
);
