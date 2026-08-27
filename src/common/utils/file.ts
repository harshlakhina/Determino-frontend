import { ICONS } from "@/common/constants/icons";

/**
 * Format bytes into human-readable size (e.g. "1.5 MB", "500 KB", "100 B")
 */
export const formatFileSize = (size: string | number): string => {
  const bytes = typeof size === "string" ? Number(size) : size;

  if (!bytes || Number.isNaN(bytes)) {
    return "";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/**
 * Returns corresponding icon name based on file MIME type
 */
export const getDocumentIcon = (mimeType: string): string => {
  if (mimeType === "application/pdf") {
    return ICONS.fileTextBold;
  }

  if (mimeType.includes("word") || mimeType.includes("document")) {
    return ICONS.fileTextBold;
  }

  if (mimeType.includes("excel") || mimeType.includes("spreadsheet")) {
    return ICONS.fileTextBold;
  }

  return ICONS.fileBold;
};
