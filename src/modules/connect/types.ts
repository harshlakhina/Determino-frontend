export type CreatePostFormValues = {
  content: string;
  image: File | null;
  link: string;
  document: File | null;
};

export type CreatePostDialogProps = {
  open: boolean;
  onClose: () => void;
};

export type CreatePostDialogHeaderProps = {
  onClose: () => void;
};

export type CreatePostUserSectionProps = {
  userName?: string;
  userRole?: string;
};

export type CreatePostMediaActionsProps = {
  showLink: boolean;
  onToggleLink: () => void;
  onSelectImage: (file: File) => void;
  onSelectDocument: (file: File) => void;
};

export type CreatePostPreviewsProps = {
  showLink: boolean;
  image: File | null;
  document: File | null;
  onRemoveImage: () => void;
  onRemoveDocument: () => void;
};

export type CreatePostDialogFooterProps = {
  onClose: () => void;
};

export type Question = {
  id: number;
  name: string;
  category: string;
  subject: string;
  time: string;
  title: string;
  description: string;
  tags: string[];
  type: string;
  helpful: string;
  replies: string;
};

export interface QuestionCardProps {
  question: Question;
}

export interface CreatePostProps {
  onClick?: () => void;
}

export type MainTabItem = {
  label: string;
  icon: string;
};

export type FilterTabItem = {
  label: string;
};

export type StudyRoomItem = {
  name: string;
  category: string;
  students: string;
  count: string;
  live: boolean;
};

export type StudyGroupItem = {
  name: string;
  members: string;
};

