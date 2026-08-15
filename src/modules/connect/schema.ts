import * as yup from "yup";
import type { CreatePostFormValues } from "./types";

export const createPostSchema: yup.ObjectSchema<CreatePostFormValues> =
  yup.object({
    content: yup
      .string()
      .trim()
      .required("Please write something before posting.")
      .max(500, "Post cannot exceed 500 characters."),

    image: yup.mixed<File>().nullable().defined(),

    link: yup.string().defined(),

    document: yup.mixed<File>().nullable().defined(),
  });
