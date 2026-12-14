import { Schema } from "mongoose";

import {
  assetSchema,
  contentStatusField,
  getModel,
  maxItemLengthValidator,
  maxItemsValidator,
  modelOptions,
  optionalHttpUrlValidator,
  orderField,
  publishedAtField,
  SLUG_PATTERN,
  slugField,
  type Asset,
  type ContentStatus,
  type Timestamps,
} from "./common";

export interface ProjectAttrs extends Timestamps {
  slug: string;
  aliases: string[];
  name: string;
  type: string;
  description: string;
  image: Asset;
  technologies: string[];
  category: string[];
  featured: boolean;
  overview: string;
  problem: string;
  features: string[];
  role: string;
  challenges: string[];
  solutions: string[];
  lessons: string[];
  improvements: string[];
  futurePlans: string[];
  liveUrl: string;
  githubUrl: string;
  status: ContentStatus;
  order: number;
  publishedAt?: Date | null;
}

const ProjectSchema = new Schema<ProjectAttrs>(
  {
    slug: slugField,
    // Aliases are indexed but not unique: MongoDB indexes an empty alias array
    // as `undefined`, which would make a unique multikey index unusable.
    aliases: {
      type: [String],
      default: [],
      trim: true,
      lowercase: true,
      validate: [
        maxItemsValidator(20, "Aliases"),
        maxItemLengthValidator(120, "Aliases"),
        {
          validator: (value: string[]) =>
            value.every((alias) => SLUG_PATTERN.test(alias)),
          message: "Every alias must be lowercase kebab-case.",
        },
      ],
    },
    name: {
      type: String,
      required: [true, "Project name is required."],
      trim: true,
      maxlength: [120, "Project name cannot exceed 120 characters."],
    },
    type: {
      type: String,
      required: [true, "Project type is required."],
      trim: true,
      maxlength: [120, "Project type cannot exceed 120 characters."],
    },
    description: {
      type: String,
      required: [true, "Project description is required."],
      trim: true,
      maxlength: [500, "Project description cannot exceed 500 characters."],
    },
    image: {
      type: assetSchema,
      required: [true, "Project image is required."],
    },
    technologies: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Technologies"),
        maxItemLengthValidator(40, "Technologies"),
      ],
    },
    category: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(10, "Categories"),
        maxItemLengthValidator(40, "Categories"),
      ],
    },
    featured: { type: Boolean, default: false },
    overview: {
      type: String,
      default: "",
      trim: true,
      maxlength: [5000, "Project overview cannot exceed 5000 characters."],
    },
    problem: {
      type: String,
      default: "",
      trim: true,
      maxlength: [5000, "Project problem cannot exceed 5000 characters."],
    },
    features: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Features"),
        maxItemLengthValidator(500, "Features"),
      ],
    },
    role: {
      type: String,
      default: "",
      trim: true,
      maxlength: [500, "Project role cannot exceed 500 characters."],
    },
    challenges: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Challenges"),
        maxItemLengthValidator(1000, "Challenges"),
      ],
    },
    solutions: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Solutions"),
        maxItemLengthValidator(1000, "Solutions"),
      ],
    },
    lessons: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Lessons"),
        maxItemLengthValidator(1000, "Lessons"),
      ],
    },
    improvements: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Improvements"),
        maxItemLengthValidator(1000, "Improvements"),
      ],
    },
    futurePlans: {
      type: [String],
      default: [],
      validate: [
        maxItemsValidator(30, "Future plans"),
        maxItemLengthValidator(1000, "Future plans"),
      ],
    },
    liveUrl: {
      type: String,
      default: "",
      trim: true,
      maxlength: [1000, "Live URL cannot exceed 1000 characters."],
      validate: optionalHttpUrlValidator,
    },
    githubUrl: {
      type: String,
      default: "",
      trim: true,
      maxlength: [1000, "GitHub URL cannot exceed 1000 characters."],
      validate: optionalHttpUrlValidator,
    },
    status: contentStatusField,
    order: orderField,
    publishedAt: publishedAtField,
  },
  modelOptions,
);

ProjectSchema.pre("validate", function validateAliases() {
  if (this.aliases.includes(this.slug)) {
    this.invalidate("aliases", "A project cannot use its own slug as an alias.");
  }
});

ProjectSchema.pre("save", function setPublishedAt() {
  if (this.status === "published" && !this.publishedAt) {
    this.publishedAt = new Date();
  }
});

ProjectSchema.index({ aliases: 1 });
ProjectSchema.index({ status: 1, order: 1 });
ProjectSchema.index({ featured: 1, status: 1 });
ProjectSchema.index({ publishedAt: -1 });

export const ProjectModel = getModel<ProjectAttrs>(
  "Project",
  ProjectSchema,
  "projects",
);
