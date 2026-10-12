import * as yup from "yup";

export const contactSchema = yup.object({
  name: yup.string().trim().required("Name is required"),

  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email is required"),

  topic: yup.string().required("Please select a topic"),

  subject: yup.string().trim().required("Subject is required"),

  message: yup.string().trim().required("Message is required"),
});
