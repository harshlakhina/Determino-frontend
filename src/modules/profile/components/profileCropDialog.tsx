import { useEffect, useState } from "react";
import Cropper from "react-easy-crop";

import { getCroppedImage } from "../utils/cropImage";
import type { CroppedAreaPixels, ProfileCropDialogProps } from "../types";
import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";

function ProfileCropDialog({
  image,
  open,
  onClose,
  onCropComplete,
  loading,
}: ProfileCropDialogProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] =
    useState<CroppedAreaPixels | null>(null);

  useEffect(() => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
  }, [image]);

  const handleSave = async () => {
    if (!croppedAreaPixels) {
      return;
    }

    const croppedBlob = await getCroppedImage(image, croppedAreaPixels);

    const croppedFile = new File([croppedBlob], "profile-photo.jpg", {
      type: croppedBlob.type,
    });

    onCropComplete(croppedFile);
  };

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[calc(100dvh-2rem)] w-full max-w-[430px] flex-col overflow-hidden rounded-2xl bg-background-card shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border-default px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              Crop profile photo
            </h2>

            <p className="mt-0.5 text-xs text-text-secondary">
              Adjust your photo before saving
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-background-secondary hover:text-text-primary"
          >
            <Icon icon={ICONS.cross} width={18} height={18} />
          </button>
        </div>

        {/* Crop area */}
        <div className="px-5 pt-5">
          <div className="relative h-60 overflow-hidden rounded-xl bg-black">
            <Cropper
              image={image}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, croppedAreaPixels) => {
                setCroppedAreaPixels(croppedAreaPixels);
              }}
            />
          </div>
        </div>

        {/* Zoom */}
        <div className="px-5 pt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">
              Zoom
            </span>

            <span className="text-xs font-medium text-text-secondary">
              {zoom.toFixed(1)}x
            </span>
          </div>

          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
            className="w-full accent-primary-600"
            aria-label="Zoom"
          />
        </div>

        {/* Actions */}
        <div className="flex shrink-0 justify-end gap-2 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border-default px-4 py-2 text-sm font-medium text-text-secondary transition hover:bg-background-secondary hover:text-text-primary"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading && (
              <Icon icon={ICONS.loading} className="animate-spin text-base" />
            )}

            {loading ? "Saving..." : "Save photo"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileCropDialog;
