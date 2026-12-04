import { type ComponentType } from "react";
import { FieldInputProps, FieldMetaProps } from "formik";

export type FormiKInputFieldProps<Value> = {
  field: FieldInputProps<Value>;
  meta: FieldMetaProps<Value>;
};

export type FormikSubmitHandler = {
  resetForm: () => void;
};

export type NavRoute = {
  title: string;
  href: string;
};

export type TimelineItem = {
  title: string;
  organisation: {
    name: string;
    href: string;
  };
  date: string;
  location: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  favicon: string;
  images: string[];
  description: string;
  tags: string[];
  sourceCodeHref?: string;
  liveWebsiteHref?: string;
};

export type Skill = {
  name: string;
  icon: ComponentType<{ className?: string }>;
};

export type SkillGroup = {
  sectionName: string;
  skills: Skill[];
};
