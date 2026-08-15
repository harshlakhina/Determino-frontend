import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Dialog from "@/common/components/dialog";
import { STRINGS } from "@/common/constants/string";

import type { CreatePostDialogProps, CreatePostFormValues } from "../../types";
import { createPostSchema } from "../../schema";

import CreatePostDialogHeader from "./createPostDialog/createPostDialogHeader";
import CreatePostUserSection from "./createPostDialog/createPostUserSection";
import CreatePostMediaActions from "./createPostDialog/createPostMediaActions";
import CreatePostPreviews from "./createPostDialog/createPostPreviews";
import CreatePostDialogFooter from "./createPostDialog/createPostDialogFooter";

function CreatePostDialog({ open, onClose }: CreatePostDialogProps) {
  const [showLink, setShowLink] = useState(false);

  const methods = useForm<CreatePostFormValues>({
    defaultValues: {
      content: "",
      image: null,
      link: "",
      document: null,
    },
    resolver: yupResolver(createPostSchema),
  });

  const content = methods.watch("content") || "";
  const image = methods.watch("image");
  const document = methods.watch("document");

  const onSubmit = (data: CreatePostFormValues) => {
    console.log(data);
  };

  const removeImage = () => {
    methods.setValue("image", null);
  };

  const removeDocument = () => {
    methods.setValue("document", null);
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
                  <textarea
                    {...methods.register("content")}
                    placeholder={STRINGS.connect.createPost.inputPlaceholder}
                    maxLength={500}
                    className="block h-[105px] min-h-[105px] w-full resize-none border-0 bg-transparent p-0 text-[16px] font-normal leading-6 text-text-primary outline-none shadow-none ring-0 placeholder:text-text-tertiary focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none"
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
                  onToggleLink={() => setShowLink((prev) => !prev)}
                  onSelectImage={(file) => methods.setValue("image", file)}
                  onSelectDocument={(file) => methods.setValue("document", file)}
                />
              </div>

              <CreatePostPreviews
                showLink={showLink}
                image={image}
                document={document}
                onRemoveImage={removeImage}
                onRemoveDocument={removeDocument}
              />
            </div>
          </div>

          <CreatePostDialogFooter onClose={onClose} />
        </form>
      </FormProvider>
    </Dialog>
  );
}

export default CreatePostDialog;
