import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Dialog from "@/common/components/dialog";
import { STRINGS } from "@/common/constants/string";

import type {
  CreatePostAttachment,
  CreatePostDialogProps,
  CreatePostFormValues,
} from "../../types";
import { createPostSchema } from "../../schema";

import CreatePostDialogHeader from "./createPostDialog/createPostDialogHeader";
import CreatePostUserSection from "./createPostDialog/createPostUserSection";
import CreatePostMediaActions from "./createPostDialog/createPostMediaActions";
import CreatePostPreviews from "./createPostDialog/createPostPreviews";
import CreatePostDialogFooter from "./createPostDialog/createPostDialogFooter";
import RHFTextField from "@/common/form/rhfTextField";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import {
  clearUploadedAttachments,
  createPostRequest,
  removeUploadedAttachment,
  uploadAttachmentRequest,
} from "../../slice";
import type { RootState } from "@/store/store";
import CreatePostLinkInput from "./createPostDialog/createPostLinkInput";
import { errorToast } from "@/common/utils/toast";
import CreatePostTags from "./createPostDialog/createPostTags";

function CreatePostDialog({ open, onClose }: CreatePostDialogProps) {
  const [showLink, setShowLink] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [showDocument, setShowDocument] = useState(false);
  const dispatch = useAppDispatch();
  const { uploadAttachmentData, createPostLoading } = useAppSelector(
    (state: RootState) => state.connect,
  );

  const methods = useForm<CreatePostFormValues>({
    defaultValues: {
      content: "",
      image: [],
      link: [],
      document: [],
      hashtags: [],
    },
    resolver: yupResolver(createPostSchema),
  });

  const content = methods.watch("content") || "";
  const image = methods.watch("image");
  const document = methods.watch("document");
  const link = methods.watch("link");
  const hashtags = methods.watch("hashtags");

  const onSubmit = (data: CreatePostFormValues) => {
    const attachments = uploadAttachmentData.map((attachment) => ({
      type: attachment.type,
      uploadId: attachment.uploadId,
      url: attachment.uploadUrl,
    }));

    const links: CreatePostAttachment[] = data.link.map((value) => ({
      type: "LINK",
      url: value,
    }));

    const payload = {
      content: data.content,
      type: "POST",
      attachments: attachments.length > 0 ? attachments : links,
      hashtags,
    };
    dispatch(createPostRequest(payload));
  };

  const handleSelectImage = () => {
    setShowImage(true);
    setShowLink(false);
    setShowDocument(false);
    // Clear other form attachments
    methods.setValue("document", []);
    methods.setValue("link", []);

    // Clear previously uploaded documents/links from Redux
    dispatch(clearUploadedAttachments());
  };

  const handleAddImage = (file: File) => {
    const currentImages = methods.getValues("image");

    if (currentImages.length >= 5) {
      errorToast(STRINGS.connect.createPost.maxImagesAlert);
      return;
    }

    methods.setValue("image", [...currentImages, file]);

    dispatch(
      uploadAttachmentRequest({
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        type: "IMAGE",
        file,
      }),
    );
  };

  const handleSelectDocument = () => {
    setShowDocument(true);
    setShowLink(false);
    setShowImage(false);

    // Clear other form attachments
    methods.setValue("image", []);
    methods.setValue("link", []);

    // Clear previously uploaded images
    dispatch(clearUploadedAttachments());
  };

  const handleAddDocment = (file: File) => {
    const currentDocuments = methods.getValues("document");

    methods.setValue("document", [...currentDocuments, file]);

    dispatch(
      uploadAttachmentRequest({
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        type: "DOCUMENT",
        file,
      }),
    );
  };

  const handleToggleLink = () => {
    setShowLink((prev) => {
      const next = !prev;

      if (next) {
        // Switching TO link mode
        methods.setValue("image", []);
        methods.setValue("document", []);

        setShowImage(false);
        setShowDocument(false);

        // Very important:
        // remove uploaded IMAGE/DOCUMENT data from Redux
        dispatch(clearUploadedAttachments());
      } else {
        // Closing link mode
        methods.setValue("link", []);
      }

      return next;
    });
  };

  const handleAddLink = (url: string) => {
    const currentLink = methods.getValues("link");

    methods.setValue("link", [...currentLink, url]);
  };

  const handleAddHashtag = (hashtag: string) => {
    const currentHashtags = methods.getValues("hashtags");
    methods.setValue("hashtags", [...currentHashtags, hashtag]);
  };

  const handleRemoveHashtag = (index: number) => {
    const currentHashtags = methods.getValues("hashtags");

    methods.setValue(
      "hashtags",
      currentHashtags.filter((_, i) => i !== index),
    );
  };
  const removeImage = (index: number) => {
    const currentImages = methods.getValues("image");

    methods.setValue(
      "image",
      currentImages.filter((_, i) => i !== index),
    );
    dispatch(removeUploadedAttachment(index));
  };

  const removeDocument = (index: number) => {
    const currentDocuments = methods.getValues("document");

    methods.setValue(
      "document",
      currentDocuments.filter((_, i) => i !== index),
    );

    dispatch(removeUploadedAttachment(index));
  };

  const handleRemoveLink = (index: number) => {
    const currentLinks = methods.getValues("link");

    methods.setValue(
      "link",
      currentLinks.filter((_, i) => i !== index),
    );
  };
  return (
    <Dialog open={open} onClose={onClose}>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col bg-white"
        >
          <CreatePostDialogHeader onClose={onClose} />

          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="px-6 py-5">
              <div className="overflow-hidden bg-white">
                <CreatePostUserSection />

                {/* Input */}
                <div className="px-4 pt-4">
                  <RHFTextField
                    name="content"
                    multiline
                    className="h-[105px] min-h-[105px] resize-none border-0 bg-transparent p-0 text-[16px] font-normal leading-6 shadow-none ring-0 placeholder:text-text-tertiary"
                    placeholder={STRINGS.connect.createPost.inputPlaceholder}
                  />

                  {/* Character count / Draft */}
                  <div className="flex h-[38px] items-end justify-between border-b border-border-default pb-[8px]">
                    <div className="flex items-center gap-[5px] text-[12px] text-text-tertiary">
                      <span className="h-[5px] w-[5px] rounded-full bg-text-tertiary" />
                      <span>{STRINGS.connect.createPost.draftSaved}</span>
                    </div>

                    <span className="text-[12px] font-medium text-text-tertiary">
                      {content.length} / 500
                    </span>
                  </div>
                </div>

                <CreatePostMediaActions
                  showLink={showLink}
                  showImage={showImage}
                  onToggleLink={handleToggleLink}
                  onSelectImage={handleSelectImage}
                  onSelectDocument={handleSelectDocument}
                  showDocument={showDocument}
                />
                {showLink && (
                  <CreatePostLinkInput
                    links={link}
                    onAdd={handleAddLink}
                    onRemove={handleRemoveLink}
                  />
                )}
              </div>

              <CreatePostPreviews
                image={image}
                document={document}
                showImage={showImage}
                showDocument={showDocument}
                onRemoveImage={removeImage}
                onRemoveDocument={removeDocument}
                onAddImage={handleAddImage}
                onAddDocument={handleAddDocment}
              />
              <CreatePostTags
                hashtags={hashtags}
                onAdd={handleAddHashtag}
                onRemove={handleRemoveHashtag}
              />
            </div>
          </div>

          <CreatePostDialogFooter
            onClose={onClose}
            loading={createPostLoading}
          />
        </form>
      </FormProvider>
    </Dialog>
  );
}

export default CreatePostDialog;
