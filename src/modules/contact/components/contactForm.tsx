import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import type { ContactFormProps, CreateContactUsFormValues } from "../types";
import { contactSchema } from "../schema";
import RHFTextField from "@/common/form/rhfTextField";
import RHFDropdown from "@/common/form/rhfDropdown";
import { useAppDispatch } from "@/common/hooks/reduxHooks";
import { createContactRequest } from "../slice";
import LoadingButton from "@/common/components/loadingButton";

export default function ContactForm({ isLoading }: ContactFormProps) {
  const contact = STRINGS.contact;
  const dispatch = useAppDispatch();

  const methods = useForm<CreateContactUsFormValues>({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      topic: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: CreateContactUsFormValues) => {
    console.log(data);

    // Connect your support API here.
    dispatch(createContactRequest(data));
    methods.reset();
  };

  return (
    <section className="rounded-2xl border border-border-default bg-background-card p-5 sm:p-8">
      <div className="mb-7">
        <h2 className="text-xl font-semibold text-text-primary">
          {contact.formTitle}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {contact.formDescription}
        </p>
      </div>

      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <RHFTextField
              name="name"
              label={contact.fields.name}
              placeholder={contact.placeholders.name}
              required
            />

            <RHFTextField
              name="email"
              label={contact.fields.email}
              placeholder={contact.placeholders.email}
              type="email"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-text-primary">
              {contact.fields.topic}
              <span className="ml-1 text-error-500">*</span>
            </label>

            <RHFDropdown
              name="topic"
              placeholder={contact.placeholders.topic}
              searchPlaceholder="Search topics..."
              className="h-10 w-full justify-between rounded-lg bg-background-primary text-sm"
              options={contact.topics}
              loading={false}
              fullWidth
            />
          </div>

          <RHFTextField
            name="subject"
            label={contact.fields.subject}
            placeholder={contact.placeholders.subject}
            required
          />

          <RHFTextField
            name="message"
            label={contact.fields.message}
            placeholder={contact.placeholders.message}
            multiline
            required
          />

          <p className="-mt-2 text-xs leading-relaxed text-text-secondary">
            {contact.privacyReminder}
          </p>

          <LoadingButton
            type="submit"
            loading={isLoading}
            loadingText="Submitting..."
            rightIcon={
              <Icon
                icon={ICONS.rightArrow}
                width={18}
                height={18}
                aria-hidden="true"
              />
            }
            className="min-h-11 h-auto rounded-lg py-3 sm:h-auto"
          >
            {contact.submitButton}
          </LoadingButton>
        </form>
      </FormProvider>
    </section>
  );
}
