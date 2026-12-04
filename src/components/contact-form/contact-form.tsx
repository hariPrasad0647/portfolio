import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { ArrowUpRightIcon, Loader2Icon } from "lucide-react";

import CustomInput from "@/components/utility/custom-input";
import CustomTextarea from "@/components/utility/custom-textarea";
import { type FormiKInputFieldProps } from "@/utility/types";

export const mailValidationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  name: Yup.string().required("Name required"),
  subject: Yup.string().required("Subject required"),
  message: Yup.string().required("Message required"),
});

export type ContactFormValues = Yup.InferType<typeof mailValidationSchema>;

export type FormFields = {
  name: keyof ContactFormValues;
  label: string;
  fieldType: "text" | "textarea";
  placeholder: string;
};

const FormFieldsData: FormFields[] = [
  {
    name: "name",
    label: "What's your name?",
    fieldType: "text",
    placeholder: "Jane Doe",
  },
  {
    name: "email",
    label: "What's your email?",
    fieldType: "text",
    placeholder: "jane@company.com",
  },
  {
    name: "subject",
    label: "What's this about?",
    fieldType: "text",
    placeholder: "A new web app, a role, a collaboration…",
  },
  {
    name: "message",
    label: "Your message",
    fieldType: "textarea",
    placeholder: "Hello Hari, I'd like to…",
  },
];

const initialFormValues: ContactFormValues = {
  email: "",
  name: "",
  message: "",
  subject: "",
};

export interface ContactFormProps {
  isSubmitting: boolean;
  // eslint-disable-next-line
  handleSubmit: (values: ContactFormValues) => Promise<void>;
}

export default function ContactForm({
  isSubmitting,
  handleSubmit,
}: ContactFormProps) {
  return (
    <Formik
      initialValues={initialFormValues}
      validationSchema={mailValidationSchema}
      onSubmit={handleSubmit}
      validateOnChange
    >
      <Form className="mt-10 flex flex-1 flex-col">
        {FormFieldsData.map((form, index) => (
          <div
            key={form.name}
            className="group flex gap-4 border-t border-background/[0.15] py-5 transition-colors focus-within:border-accent"
          >
            <span className="pt-0.5 font-mono text-xs text-background/40 transition-colors group-focus-within:text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <label
                htmlFor={form.name}
                className="block font-display text-lg font-semibold sm:text-xl"
              >
                {form.label}
              </label>
              <Field name={form.name}>
                {({ field, meta }: FormiKInputFieldProps<string>) => (
                  <>
                    {form.fieldType === "text" ? (
                      <CustomInput
                        id={form.name}
                        {...field}
                        type={form.name === "email" ? "email" : "text"}
                        placeholder={form.placeholder}
                        autoComplete={
                          form.name === "subject" ? "off" : form.name
                        }
                        aria-invalid={Boolean(meta.touched && meta.error)}
                      />
                    ) : (
                      <CustomTextarea
                        id={form.name}
                        rows={4}
                        {...field}
                        placeholder={form.placeholder}
                        aria-invalid={Boolean(meta.touched && meta.error)}
                      />
                    )}
                    {Boolean(meta.touched && meta.error) && (
                      <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-accent">
                        {meta.error}
                      </span>
                    )}
                  </>
                )}
              </Field>
            </div>
          </div>
        ))}

        <button
          aria-label="Send message"
          type="submit"
          disabled={isSubmitting}
          className="group mt-6 flex w-full items-center justify-between rounded-full bg-accent py-2 pl-7 pr-2 text-accent-foreground transition-transform duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="font-display text-lg font-bold">
            {isSubmitting ? "Sending…" : "Send message"}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-foreground text-accent transition-transform duration-500 group-hover:rotate-45">
            {isSubmitting ? (
              <Loader2Icon className="h-5 w-5 animate-spin" />
            ) : (
              <ArrowUpRightIcon className="h-5 w-5" />
            )}
          </span>
        </button>
      </Form>
    </Formik>
  );
}
