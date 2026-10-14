export type CreateContactUsFormValues = {
  name: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
};

export interface ContactFormProps{
  isLoading:boolean
}

export type CreateContactUsPayload = {
  name: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
};

export interface ContactState {
  createContactLoading: boolean;
  createContactError: string | null;
}
