import { useEffect, useRef, useState } from "react";

import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import ProfileAvatarPreviewDialog from "./profileAvatarPreviewDialog";
import ProfileCropDialog from "./profileCropDialog";

import type { ProfileAvatarUploaderProps } from "../types";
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
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayAvatar = croppedImage || avatar;

  const handleOpenPreview = () => {
    setIsPreviewOpen(true);
  };

  const handleChangePhoto = () => {
    setIsPreviewOpen(false);
    fileInputRef.current?.click();
  };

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
        uploadId: avatarUpload.uploadId,
        uploadUrl: avatarUpload.uploadUrl,
        file,
      }),
    );

    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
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

  /*
   * Cleanup only when component unmounts.
   * Do not revoke the current croppedImage whenever state changes.
   */
  useEffect(() => {
    return () => {
      if (selectedImage) {
        URL.revokeObjectURL(selectedImage);
      }

      if (croppedImage) {
        URL.revokeObjectURL(croppedImage);
      }
    };
  }, []);

  /*
   * After successful upload, close the crop flow.
   * Keep croppedImage because it is used for immediate UI preview.
   */
  useEffect(() => {
    if (avatarUploadConfirm) {
      setSelectedImage(null);
    }
  }, [avatarUploadConfirm]);

  return (
    <div className="relative mx-auto shrink-0 lg:mx-0">
      {/* Profile Avatar */}
      <button
        type="button"
        onClick={handleOpenPreview}
        className="block rounded-full"
        aria-label="View profile photo"
      >
        {displayAvatar ? (
          <img
            src={displayAvatar}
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

      {/* File Input */}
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

      {/* Profile Preview Dialog */}
      <ProfileAvatarPreviewDialog
        open={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        avatar={displayAvatar}
        fullName={fullName}
        initials={initials}
        onChangePhoto={handleChangePhoto}
      />
    </div>
  );
}

export default ProfileAvatarUploader;
