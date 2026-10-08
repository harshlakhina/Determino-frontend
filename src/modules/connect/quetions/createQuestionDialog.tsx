import Dialog from "@/common/components/dialog";
import RHFTextField from "@/common/form/rhfTextField";
import { STRINGS } from "@/common/constants/string";
import { FormProvider, useForm } from "react-hook-form";
import type {
  CreateQuestionDialogProps,
  CreateQuestionFormValues,
} from "../types";
import CreateQuestionDialogHeader from "./createQuestionDialogHeader";
import CreateQuestionDialogFooter from "./createQuestionDialogFooter";
import CreateQuestionTags from "./createQuestionTags";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { createQuestionRequest } from "../slice";
import { yupResolver } from "@hookform/resolvers/yup";
import { creatQuestionSchema } from "../utils";
import { useEffect } from "react";

function CreateQuestionDialog({ open, onClose }: CreateQuestionDialogProps) {
  const methods = useForm<CreateQuestionFormValues>({
    defaultValues: {
      title: "",
      content: "",
      hashtags: [],
    },

    resolver: yupResolver(creatQuestionSchema),
  });
  const { createQuestionData } = useAppSelector((state) => state.connect);

  const dispatch = useAppDispatch();

  const { handleSubmit, watch } = methods;
  const hashtags = watch("hashtags");

  const resetForm = () => {
    methods.reset({
      title: "",
      content: "",
      hashtags: [],
    });
  };

  useEffect(() => {
    if (createQuestionData) {
      resetForm();
    }
  }, [createQuestionData]);

  const onSubmit = (data: CreateQuestionFormValues) => {
    const { title, content, hashtags } = data;
    const payload = { title, content, hashtags };

    dispatch(createQuestionRequest(payload));
    onClose();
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

  return (
    <Dialog open={open} onClose={onClose}>
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex max-h-[90vh] w-full flex-col overflow-hidden bg-white"
        >
          {/* Header */}
          <CreateQuestionDialogHeader onClose={onClose} />

          {/* Scrollable body */}
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
            {/* Question */}
            <div className="mb-6">
              <h2 className="mb-2 text-[14px] font-bold text-[#686C7E]">
                Your Question
              </h2>

              <RHFTextField
                name="title"
                placeholder={
                  STRINGS.connect.createQuestion.titleInputPlaceholder
                }
                className="border-0 bg-transparent px-0 shadow-none ring-0 focus:ring-0"
              />
            </div>
            {/* Details */}
            <div className="mb-6">
              <h2 className="mb-2 text-[14px] font-bold text-[#686C7E]">
                Add details
              </h2>

              <RHFTextField
                name="content"
                multiline
                placeholder={
                  STRINGS.connect.createQuestion.detailInputPlaceholder
                }
                className="!min-h-[90px] !h-[90px] resize-none border-0 bg-transparent p-0 text-[15px] font-normal leading-6 shadow-none ring-0 placeholder:text-text-tertiary focus:ring-0"
              />
            </div>

            {/* Tags */}
            <CreateQuestionTags
              hashtags={hashtags}
              onAdd={handleAddHashtag}
              onRemove={handleRemoveHashtag}
            />
          </div>

          <CreateQuestionDialogFooter onClose={onClose} />
        </form>
      </FormProvider>
    </Dialog>
  );
}

export default CreateQuestionDialog;
