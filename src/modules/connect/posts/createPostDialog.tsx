import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Dialog from "@/common/components/dialog";
import { STRINGS } from "@/common/constants/string";

import type {
  CreatePostAttachment,
  CreatePostDialogProps,
  CreatePostFormValues,
} from "../types";
import { createPostSchema } from "../utils";

import CreatePostDialogHeader from "./createPostDialogHeader";
import CreatePostUserSection from "./createPostUserSection";
import CreatePostMediaActions from "./createPostMediaActions";
import CreatePostPreviews from "./createPostPreviews";
import CreatePostDialogFooter from "./createPostDialogFooter";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import {
  clearUploadAttachmentFailures,
  clearUploadedAttachments,
  createPostRequest,
  removeUploadedAttachment,
  uploadAttachmentRequest,
} from "../slice";
import type { RootState } from "@/store/store";
import CreatePostLinkInput from "./createPostLinkInput";
import { errorToast } from "@/common/utils/toast";
import CreatePostTags from "./createPostTags";
import CreatePostPoll from "./createPostPoll";
import CreatePostContentInput from "./createPostContentInput";

function CreatePostDialog({ open, onClose }: CreatePostDialogProps) {
  const [showLink, setShowLink] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [showDocument, setShowDocument] = useState(false);
  const [showPoll, setShowPoll] = useState(false);
  const dispatch = useAppDispatch();

  const {
    uploadAttachmentData,
    uploadAttachmentLoading,
    createPostData,
    uploadAttachmentFailedTempIds,
  } = useAppSelector((state: RootState) => state.connect);

  const isAttachmentUploading = Object.values(uploadAttachmentLoading).some(
    Boolean,
  );

  useEffect(() => {
    if (!uploadAttachmentFailedTempIds.length) return;

    const failedIds = uploadAttachmentFailedTempIds;

    methods.setValue(
      "image",
      methods
        .getValues("image")
        .filter((item) => !failedIds.includes(item.tempId)),
    );

    methods.setValue(
      "document",
      methods
        .getValues("document")
        .filter((item) => !failedIds.includes(item.tempId)),
    );

    dispatch(clearUploadAttachmentFailures());
  }, [uploadAttachmentFailedTempIds, dispatch]);
  const methods = useForm<CreatePostFormValues>({
    defaultValues: {
      title: "",
      content: "",
      image: [],
      link: [],
      document: [],
      hashtags: [],
      pollOptions: ["", ""],
    },
    resolver: yupResolver(createPostSchema),
  });

  const content = methods.watch("content") || "";
  const image = methods.watch("image");
  const document = methods.watch("document");
  const link = methods.watch("link");
  const hashtags = methods.watch("hashtags");
  const pollOptions = methods.watch("pollOptions");

  const resetForm = () => {
    methods.reset({
      title: "",
      content: "",
      image: [],
      link: [],
      document: [],
      hashtags: [],
      pollOptions: ["", ""],
    });

    setShowLink(false);
    setShowImage(false);
    setShowDocument(false);
    setShowPoll(false);

    dispatch(clearUploadedAttachments());
  };

  useEffect(() => {
    if (createPostData) {
      resetForm();
    }
  }, [createPostData]);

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

    const poll = showPoll ? { options: data.pollOptions } : undefined;

    const payload = {
      title: data.title,
      content: data.content,
      type: "POST",
      attachments: attachments.length > 0 ? attachments : links,
      hashtags,
      poll,
    };
    dispatch(createPostRequest(payload));
    onClose();
  };

  const handleSelectImage = () => {
    setShowImage(true);
    setShowLink(false);
    setShowDocument(false);
    setShowPoll(false);
    // Clear other form attachments
    methods.setValue("document", []);
    methods.setValue("link", []);
    methods.setValue("pollOptions", ["", ""]);

    // Clear previously uploaded documents/links from Redux
    dispatch(clearUploadedAttachments());
  };

  const handleAddImage = (file: File) => {
    const currentImages = methods.getValues("image");

    if (currentImages.length >= 5) {
      errorToast(STRINGS.connect.createPost.maxImagesAlert);
      return;
    }

    const tempId = crypto.randomUUID();

    methods.setValue("image", [
      ...currentImages,
      {
        tempId,
        file,
      },
    ]);

    dispatch(
      uploadAttachmentRequest({
        tempId,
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
    setShowPoll(false);

    // Clear other form attachments
    methods.setValue("image", []);
    methods.setValue("link", []);
    methods.setValue("pollOptions", ["", ""]);

    // Clear previously uploaded images
    dispatch(clearUploadedAttachments());
  };

  const handleSelectPoll = () => {
    setShowPoll((prev) => !prev);
    setShowDocument(false);
    setShowLink(false);
    setShowImage(false);

    methods.setValue("image", []);
    methods.setValue("link", []);
    methods.setValue("document", []);

    dispatch(clearUploadedAttachments());
  };

  const handleAddDocment = (file: File) => {
    const currentDocuments = methods.getValues("document");

    const tempId = crypto.randomUUID();

    methods.setValue("document", [
      ...currentDocuments,
      {
        tempId,
        file,
      },
    ]);

    dispatch(
      uploadAttachmentRequest({
        tempId,
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        type: "DOCUMENT",
        file,
      }),
    );
  };

  const handleAddPollOption = () => {
    const currentOptions = methods.getValues("pollOptions");

    methods.setValue("pollOptions", [...currentOptions, ""]);
  };

  const handleChangePollOption = (index: number, value: string) => {
    const currentOptions = methods.getValues("pollOptions");

    const updatedOptions = [...currentOptions];
    updatedOptions[index] = value;

    methods.setValue("pollOptions", updatedOptions);
  };

  const handleRemovePollOption = (index: number) => {
    const currentOptions = methods.getValues("pollOptions");

    methods.setValue(
      "pollOptions",
      currentOptions.filter((_, i) => i !== index),
    );
  };

  const handleToggleLink = () => {
    setShowLink((prev) => {
      const next = !prev;

      if (next) {
        // Switching TO link mode
        methods.setValue("image", []);
        methods.setValue("document", []);
        methods.setValue("pollOptions", ["", ""]);

        setShowImage(false);
        setShowDocument(false);
        setShowPoll(false);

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
                <CreatePostContentInput content={content} />

                <CreatePostMediaActions
                  showLink={showLink}
                  showImage={showImage}
                  showDocument={showDocument}
                  showPoll={showPoll}
                  onToggleLink={handleToggleLink}
                  onSelectImage={handleSelectImage}
                  onSelectDocument={handleSelectDocument}
                  onTogglePoll={handleSelectPoll}
                />
                {showLink && (
                  <CreatePostLinkInput
                    links={link}
                    onAdd={handleAddLink}
                    onRemove={handleRemoveLink}
                  />
                )}

                {showPoll && (
                  <CreatePostPoll
                    options={pollOptions}
                    onAddOption={handleAddPollOption}
                    onChangeOption={handleChangePollOption}
                    onRemoveOption={handleRemovePollOption}
                  />
                )}
              </div>

              <CreatePostPreviews
                image={image}
                document={document}
                showImage={showImage}
                showDocument={showDocument}
                uploadAttachmentLoading={uploadAttachmentLoading}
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
            loading={isAttachmentUploading}
          />
        </form>
      </FormProvider>
    </Dialog>
  );
}

export default CreatePostDialog;
