import { Schema } from "mongoose";

import {
  contentStatusField,
  getModel,
  modelOptions,
  orderField,
  SKILL_STATUSES,
  type ContentStatus,
  type SkillStatus,
  type Timestamps,
} from "./common";

export interface SkillItemAttrs {
  name: string;
  status: SkillStatus;
}

export interface SkillGroupAttrs extends Timestamps {
  title: string;
  items: SkillItemAttrs[];
  status: ContentStatus;
  order: number;
}

const SkillItemSchema = new Schema<SkillItemAttrs>(
  {
    name: {
      type: String,
      required: [true, "Skill name is required."],
      trim: true,
      maxlength: [80, "Skill name cannot exceed 80 characters."],
    },
    status: {
      type: String,
      required: true,
      enum: [...SKILL_STATUSES],
      default: "established",
    },
  },
  { _id: false, versionKey: false },
);

const SkillGroupSchema = new Schema<SkillGroupAttrs>(
  {
    title: {
      type: String,
      required: [true, "Skill group title is required."],
      unique: true,
      trim: true,
      maxlength: [100, "Skill group title cannot exceed 100 characters."],
    },
    items: {
      type: [SkillItemSchema],
      default: [],
      validate: {
        validator: (value: SkillItemAttrs[]) =>
          value.length > 0 && value.length <= 40,
        message: "A skill group must contain between 1 and 40 items.",
      },
    },
    status: contentStatusField,
    order: orderField,
  },
  modelOptions,
);

SkillGroupSchema.index({ status: 1, order: 1 });

export const SkillGroupModel = getModel<SkillGroupAttrs>(
  "SkillGroup",
  SkillGroupSchema,
  "skillGroups",
);
