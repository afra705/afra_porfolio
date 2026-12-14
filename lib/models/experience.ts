import { Schema } from "mongoose";

import {
  contentStatusField,
  getModel,
  maxItemLengthValidator,
  maxItemsValidator,
  modelOptions,
  orderField,
  type ContentStatus,
  type Timestamps,
} from "./common";

export interface ExperienceAttrs extends Timestamps {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  status: ContentStatus;
  order: number;
}

const ExperienceSchema = new Schema<ExperienceAttrs>(
  {
    title: {
      type: String,
      required: [true, "Experience title is required."],
      trim: true,
      maxlength: [120, "Experience title cannot exceed 120 characters."],
    },
    company: {
      type: String,
      required: [true, "Company is required."],
      trim: true,
      maxlength: [120, "Company cannot exceed 120 characters."],
    },
    period: {
      type: String,
      required: [true, "Experience period is required."],
      trim: true,
      maxlength: [80, "Experience period cannot exceed 80 characters."],
    },
    responsibilities: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(20, "Responsibilities"),
        maxItemLengthValidator(500, "Responsibilities"),
      ],
    },
    technologies: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(20, "Technologies"),
        maxItemLengthValidator(40, "Technologies"),
      ],
    },
    contributions: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(20, "Contributions"),
        maxItemLengthValidator(500, "Contributions"),
      ],
    },
    status: contentStatusField,
    order: orderField,
  },
  modelOptions,
);

ExperienceSchema.index({ status: 1, order: 1 });
ExperienceSchema.index({ company: 1, status: 1 });

export const ExperienceModel = getModel<ExperienceAttrs>(
  "Experience",
  ExperienceSchema,
  "experiences",
);
