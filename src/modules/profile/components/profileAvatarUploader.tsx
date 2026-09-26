import { useEffect, useRef, useState } from "react";

import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import ProfileCropDialog from "./profileCropDialog";
import type { ProfileAvatarUploaderProps } from "../types";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { avatarUploadConfirmRequest, avatarUploadRequest } from "../slice";

function ProfileAvatarUploader({
  avatar,
  fullName,
  initials,
}: ProfileAvatarUploaderProps) {
  const dispatch = useAppDispatch();
  const { avatarUpload, avatarUploadConfrimLoading, avatarUploadConfirm } =
    useAppSelector((state) => state.profile);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    dispatch(
      avatarUploadRequest({
        mimeType: file.type,
        fileName: file.name,
        fileSize: file.size,
      }),
    );

    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
    }

    const imageUrl = URL.createObjectURL(file);

    setSelectedImage(imageUrl);
    event.target.value = "";
  };

  const handleCropComplete = (file: File) => {
    if (!avatarUpload) {
      return;
    }

    dispatch(
      avatarUploadConfirmRequest({
        uploadId: avatarUpload?.uploadId,
        uploadUrl: avatarUpload?.uploadUrl,
        file,
      }),
    );

    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
    }

    if (croppedImage) {
      URL.revokeObjectURL(croppedImage);
    }

    const imageUrl = URL.createObjectURL(file);

    setCroppedImage(imageUrl);
  };

  const handleCloseCropDialog = () => {
    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
    }

    setSelectedImage(null);
  };

  useEffect(() => {
    return () => {
      if (selectedImage) {
        URL.revokeObjectURL(selectedImage);
      }

      if (croppedImage) {
        URL.revokeObjectURL(croppedImage);
      }
    };
  }, [selectedImage, croppedImage]);

  useEffect(() => {
    if (avatarUploadConfirm) {
      setSelectedImage(null);
    }
  }, [avatarUploadConfirm]);

  return (
    <div className="relative mx-auto shrink-0 lg:mx-0">
      {/* Avatar */}
      <button
        type="button"
        onClick={handleOpenFilePicker}
        className="block rounded-full"
        aria-label="Change profile photo"
      >
        {croppedImage || avatar ? (
          <img
            src={croppedImage || avatar || ""}
            alt={fullName}
            className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
          />
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-600 sm:h-32 sm:w-32 sm:text-3xl">
            {initials}
          </div>
        )}
      </button>

      {/* Camera */}
      <button
        type="button"
        onClick={handleOpenFilePicker}
        className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white shadow-sm transition hover:bg-primary-700"
        aria-label="Change profile photo"
      >
        <Icon icon={ICONS.camera} className="text-sm" />
      </button>

      {/* File input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Crop Dialog */}
      {selectedImage && (
        <ProfileCropDialog
          image={selectedImage}
          open={true}
          onClose={handleCloseCropDialog}
          onCropComplete={handleCropComplete}
          loading={avatarUploadConfrimLoading}
        />
      )}
    </div>
  );
}

export default ProfileAvatarUploader;
