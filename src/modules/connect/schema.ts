import * as yup from "yup";
import { STRINGS } from "@/common/constants/string";
import type { CreatePostFormValues } from "./types";

export const createPostSchema: yup.ObjectSchema<CreatePostFormValues> =
  yup.object({
    content: yup
      .string()
      .trim()
      .required(STRINGS.connect.validation.contentRequired)
      .max(500, STRINGS.connect.validation.contentMax),

    image: yup.array().of(yup.mixed<File>().required()).defined(),

    link: yup.string().defined(),

    document: yup.array().of(yup.mixed<File>().required()).defined(),
  });

