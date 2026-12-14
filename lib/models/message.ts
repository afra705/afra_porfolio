import { Schema } from "mongoose";

import {
  EMAIL_PATTERN,
  getModel,
  MESSAGE_STATUSES,
  modelOptions,
  type MessageStatus,
  type Timestamps,
} from "./common";

export interface MessageAttrs extends Timestamps {
  name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
  status: MessageStatus;
  readAt?: Date | null;
}

const MessageSchema = new Schema<MessageAttrs>(
  {
    name: {
      type: String,
      required: [true, "Sender name is required."],
      trim: true,
      maxlength: [100, "Sender name cannot exceed 100 characters."],
    },
    email: {
      type: String,
      required: [true, "Sender email is required."],
      trim: true,
      lowercase: true,
      maxlength: [254, "Sender email cannot exceed 254 characters."],
      match: [EMAIL_PATTERN, "Sender email must be valid."],
    },
    subject: {
      type: String,
      default: "",
      trim: true,
      maxlength: [160, "Subject cannot exceed 160 characters."],
    },
    service: {
      type: String,
      default: "",
      trim: true,
      maxlength: [80, "Service cannot exceed 80 characters."],
    },
    message: {
      type: String,
      required: [true, "Message is required."],
      trim: true,
      minlength: [10, "Message must be at least 10 characters."],
      maxlength: [5000, "Message cannot exceed 5000 characters."],
    },
    status: {
      type: String,
      required: true,
      enum: [...MESSAGE_STATUSES],
      default: "new",
    },
    readAt: { type: Date, default: null },
  },
  modelOptions,
);

MessageSchema.index({ status: 1, createdAt: -1 });
MessageSchema.index({ email: 1, createdAt: -1 });

export const MessageModel = getModel<MessageAttrs>(
  "Message",
  MessageSchema,
  "messages",
);
