export type CreatePostFormValues = {
  content: string;
  image: File[];
  link: string;
  document: File[];
};

export type AttachmentType = "IMAGE" | "DOCUMENT";

export type CreatePostAttachment = {
  type: AttachmentType;
  uploadId: string;
  url: string;
};

export type CreatePostPayload = {
  content: string;
  type: string;
  attachments: CreatePostAttachment[];
};

export type AttachmentItem = {
  id: string;
  type: string;
  fileName: string;
  mimeType: string;
  fileSize: string;
  url: string;
};

export type QuestionAuthor = {
  id: string;
  name: string;
  exam: string;
};

export type CreatePostResponse = {
  id: string;
  type: string;
  content: string;
  hashtags: string[];
  attachments: AttachmentItem[];
  poll: unknown | null;
  createdAt: string;
};

export interface UploadAttachmentUrlPayload {
  fileName: string;
  mimeType: string;
  fileSize: number;
  type: AttachmentType;
  file: File;
}

export interface UploadAttachmentUrlResponse {
  uploadUrl: string;
  url?: string;
  attachmentId?: string;
}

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
  image: File[];
  document: File[];
  onRemoveImage: (index: number) => void;
  onRemoveDocument: (index: number) => void;
};

export type CreatePostDialogFooterProps = {
  onClose: () => void;
};

export type Question = {
  id: string;
  content: string;
  type: string;
  createdAt: string;

  author: QuestionAuthor;

  helpfulCount: number;
  isHelpful: boolean;

  attachments: AttachmentItem[];
};

export interface UploadAttachmentResponse {
  uploadId: string;
  storagePath: string;
  uploadUrl: string;
  type: AttachmentType;
}

export type ConnectState = {
  loading: boolean;
  posts: Question[];
  error: string | null;

  createPostLoading: boolean;
  createPostData: CreatePostResponse | null;
  createPostError: string | null;

  uploadAttachmentLoading: boolean;
  uploadAttachmentData: UploadAttachmentResponse[];
  uploadAttachmentError: string | null;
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
