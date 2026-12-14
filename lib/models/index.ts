export * from "./common";
export { DesignModel, type DesignAttrs } from "./design";
export { ExperienceModel, type ExperienceAttrs } from "./experience";
export { MessageModel, type MessageAttrs } from "./message";
export { ProfileModel, type ProfileAttrs } from "./profile";
export { ProjectModel, type ProjectAttrs } from "./project";
export { ResumeModel, type ResumeAttrs } from "./resume";
export { ServiceModel, type ServiceAttrs } from "./service";
export { SkillGroupModel, type SkillGroupAttrs } from "./skill-group";
export { SocialLinkModel, type SocialLinkAttrs } from "./social-link";

import { DesignModel } from "./design";
import { ExperienceModel } from "./experience";
import { MessageModel } from "./message";
import { ProfileModel } from "./profile";
import { ProjectModel } from "./project";
import { ResumeModel } from "./resume";
import { ServiceModel } from "./service";
import { SkillGroupModel } from "./skill-group";
import { SocialLinkModel } from "./social-link";

/** Every registered model, used for index setup and integration tests. */
export const allModels = {
  DesignModel,
  ExperienceModel,
  MessageModel,
  ProfileModel,
  ProjectModel,
  ResumeModel,
  ServiceModel,
  SkillGroupModel,
  SocialLinkModel,
} as const;
