import { Icon } from "@iconify/react";
import { useEffect } from "react";
import Dialog from "@/common/components/dialog";
import type {
  ChangePasswordDialogProps,
  ChangePasswordFormValues,
} from "../types";
import { FormProvider, useForm } from "react-hook-form";
import RHFTextField from "@/common/form/rhfTextField";
import { ICONS } from "@/common/constants/icons";
import LoadingButton from "@/common/components/loadingButton";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { changePasswordRequest, resetChangePasswordStatus } from "../slice";
import { yupResolver } from "@hookform/resolvers/yup";
import { changePasswordSchema } from "../schema";

function ChangePasswordDialog({ open, onClose }: ChangePasswordDialogProps) {
  const dispatch = useAppDispatch();

  const methods = useForm<ChangePasswordFormValues>({
    resolver: yupResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { handleSubmit, reset } = methods;

  const changePasswordLoading = useAppSelector(
    (state) => state.profile.changePasswordLoading,
  );

  const changePasswordSuccess = useAppSelector(
    (state) => state.profile.changePasswordData,
  );

  const changePasswordError = useAppSelector(
    (state) => state.profile.changePasswordError,
  );

  const handleClose = () => {
    reset();
    dispatch(resetChangePasswordStatus());
    onClose();
  };

  const onSubmit = (data: ChangePasswordFormValues) => {
    dispatch(changePasswordRequest(data));
  };

  useEffect(() => {
    if (changePasswordSuccess && open) {
      handleClose();
    }
  }, [changePasswordSuccess, open]);

  useEffect(() => {
    if (!open) {
      reset();
      dispatch(resetChangePasswordStatus());
    }
  }, [open, reset, dispatch]);

  return (
    <Dialog open={open} onClose={handleClose} cls="sm:max-w-lg">
      <div className="flex max-h-[85dvh] flex-col">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border-light px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-text-primary">
              Change password
            </h2>

            <p className="mt-1 text-sm text-text-secondary">
              Update your password to keep your account secure.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-background-secondary hover:text-text-primary"
          >
            <Icon icon={ICONS.cross} width={18} height={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <FormProvider {...methods}>
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <RHFTextField
                name="oldPassword"
                label="Current password"
                type="password"
                placeholder="Enter current password"
                required
              />

              <RHFTextField
                name="newPassword"
                label="New password"
                type="password"
                placeholder="Enter new password"
                required
              />

              <RHFTextField
                name="confirmPassword"
                label="Confirm new password"
                type="password"
                placeholder="Re-enter new password"
                required
              />

              {changePasswordError && (
                <div className="flex items-start gap-3 rounded-lg border border-error-100 bg-error-50 p-3">
                  <Icon
                    icon="solar:info-circle-linear"
                    className="mt-0.5 shrink-0 text-lg text-error-600"
                  />

                  <p className="text-sm leading-5 text-error-600">
                    {changePasswordError}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border border-border-default px-4 py-2 text-sm font-medium text-text-primary transition hover:bg-background-secondary"
                >
                  Cancel
                </button>

                <LoadingButton
                  type="submit"
                  loading={changePasswordLoading}
                  loadingText="Updating password..."
                  fullWidth={false}
                  className="!h-10 !w-auto rounded-lg px-4 text-sm sm:!h-10"
                >
                  Update password
                </LoadingButton>
              </div>
            </form>
          </FormProvider>
        </div>
      </div>
    </Dialog>
  );
}

export default ChangePasswordDialog;
