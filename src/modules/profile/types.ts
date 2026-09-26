import type { UseFormReturn } from "react-hook-form";

export interface EditProfileFormValues {
  firstName: string;
  lastName: string;
  bio: string | null;
}

export const profileTabs = ["My Posts", "My Questions", "Saved"] as const;

export type ProfileTab = (typeof profileTabs)[number];

export interface SignOutDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export type ProfileHeaderProps = {
  profile: ProfileData;
  onEditProfile: () => void;
};

export type EditProfileDialogProps = {
  open: boolean;
  onClose: () => void;
  methods: UseFormReturn<EditProfileFormValues>;
  onSubmit: (data: EditProfileFormValues) => void;
};

export type ProfileData = {
  id: string;
  email: string;
  createdAt: string;
  profile: {
    firstName: string;
    lastName: string;
    role: string;
    bio: string | null;
    avatar: string | null;
    exam: {
      id: string;
      name: string;
    };
  };
};

export interface ProfileState {
  profile: ProfileData | null;
  profileLoading: boolean;
  profileError: string | null;

  updateProfileLoading: boolean;
  updateProfileError: string | null;
}
