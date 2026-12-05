import { object, string } from "yup";

export const mailValidationSchema = object({
  name: string().trim().required("Please add your name").max(80),
  email: string()
    .trim()
    .email("That email doesn't look quite right")
    .required("Please add your email"),
  subject: string().trim().required("Please add a subject").max(120),
  message: string()
    .trim()
    .min(10, "A few more words, please")
    .max(4000)
    .required("Please write a message"),
});
