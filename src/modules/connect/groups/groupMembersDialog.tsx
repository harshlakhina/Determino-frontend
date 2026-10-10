import { FormProvider, useForm } from "react-hook-form";
import type {
  GroupColor,
  GroupEditFormValues,
  GroupMembersDialogProps,
} from "../types";
import { useState } from "react";
import { ICONS } from "@/common/constants/icons";
import { Icon } from "@iconify/react";
import GroupEditForm from "./groupEditForm";
import Dialog from "@/common/components/dialog";
import RHFTextField from "@/common/form/rhfTextField";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { promoteGroupMemberRequest, updateGroupRequest } from "../slice";

const GROUP_COLOR_MAP: Record<GroupColor, string> = {
  PURPLE: "#6658E8",
  GREEN: "#4FC487",
  CORAL: "#F05F5F",
  AMBER: "#F2B24F",
  BLUE: "#4C9BE8",
};

function GroupMembersDialog({
  open,
  onClose,
  members,
  loading,
  group,
  currentUserId,
  loadMoreLoading,
  hasMore,
  onLoadMore,
}: GroupMembersDialogProps) {
  const dispatch = useAppDispatch();
  const { updateGroupLoading, promoteGroupMemberLoading } = useAppSelector(
    (state) => state.connect,
  );

  const methods = useForm<GroupEditFormValues>({
    defaultValues: {
      name: group?.name ?? "",
      description: group?.description ?? "",
    },
  });

  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const currentUserMember = members.find(
    (member) => member.id === currentUserId,
  );

  const isCurrentUserAdmin = currentUserMember?.role === "ADMIN";

  const getInitials = (name: string) => {
    return name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const groupColor = GROUP_COLOR_MAP[group?.color ?? "PURPLE"];

  const handleClose = () => {
    setOpenActionId(null);
    setIsEditMode(false);
    onClose();
  };

  const handleEdit = () => {
    methods.reset({
      name: group?.name ?? "",
      description: group?.description ?? "",
    });

    setIsEditMode(true);
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
  };

  function handleUpdateGroup(data: GroupEditFormValues) {
    const { name, description } = data;
    if (!group?.id) return;
    dispatch(
      updateGroupRequest({
        name,
        description,
        groupId: group?.id,
      }),
    );
  }

  const handleMembersScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;

    const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;

    if (!isNearBottom || !hasMore || loadMoreLoading) {
      return;
    }

    onLoadMore();
  };

  if (!group) {
    return null;
  }

  return (
    <FormProvider {...methods}>
      <Dialog open={open} onClose={handleClose}>
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50">
              <Icon
                icon={ICONS.viewMembers}
                className="h-[18px] w-[18px] text-[#6658E8]"
              />
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-[14px] font-bold text-gray-900">
                Group Members
              </h2>

              <p className="mt-0.5 text-[10px] text-gray-400">
                {members.length} {members.length === 1 ? "member" : "members"}{" "}
                in this group
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <Icon icon={ICONS.cross} width={16} height={16} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          className="min-h-0 flex-1 overflow-y-auto"
          onScroll={handleMembersScroll}
        >
          {" "}
          {/* Group Information */}
          <div className="shrink-0 border-b border-gray-100 px-5 py-3.5">
            <div className="flex items-center gap-3">
              {/* Group Avatar */}
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[19px] font-black text-white"
                style={{ backgroundColor: groupColor }}
              >
                {getInitials(group?.name)}
              </div>

              {/* Group Details */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-xl font-bold leading-tight text-gray-900">
                  {group.name}
                </h3>

                <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-gray-500">
                  {group.description}
                </p>
              </div>

              {/* Edit */}
              {isCurrentUserAdmin && (
                <button
                  type="button"
                  onClick={handleEdit}
                  aria-label="Edit group"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition hover:bg-gray-50 hover:text-gray-800"
                >
                  <Icon icon={ICONS.edit} className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Member Count */}
            <div className="mt-2.5">
              <span className="inline-flex items-center rounded-full border border-purple-100 bg-purple-50 px-2.5 py-1 text-[9px] font-semibold text-[#6658E8]">
                <span className="mr-1 font-bold">{group.memberCount}</span>
                members
              </span>
            </div>
          </div>
          {/* Edit Form */}
          {isEditMode && (
            <GroupEditForm
              onCancel={handleCancelEdit}
              onSubmit={handleUpdateGroup}
              loading={updateGroupLoading}
            />
          )}
          {/* Members Header */}
          <div className="flex items-center justify-between px-5 pb-2 pt-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-gray-400">
              Members
            </p>

            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold text-gray-500">
              {members.length}
            </span>
          </div>
          {/* Search Members */}
          <div className="shrink-0 px-5 py-2">
            <RHFTextField
              name="search"
              placeholder="Search members..."
              leftIcon={
                <Icon
                  icon={ICONS.magnifier}
                  className="h-3 w-3 text-gray-400"
                />
              }
            />
          </div>
          {/* Members */}
          <div className="px-3 pb-5">
            {loading ? (
              <div className="space-y-1">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5"
                  >
                    <div className="h-9 w-9 animate-pulse rounded-full bg-gray-100" />

                    <div className="flex-1 space-y-1.5">
                      <div className="h-2.5 w-32 animate-pulse rounded bg-gray-100" />
                      <div className="h-2 w-14 animate-pulse rounded bg-gray-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : members.length === 0 ? (
              <div className="flex min-h-[180px] flex-col items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50">
                  <Icon
                    icon={ICONS.viewMembers}
                    className="h-5 w-5 text-gray-300"
                  />
                </div>

                <p className="mt-2 text-[12px] font-semibold text-gray-700">
                  No members found
                </p>
              </div>
            ) : (
              <div className="overflow-visible bg-white">
                {members.map((member) => {
                  const isPromoting = promoteGroupMemberLoading[member.id];

                  return (
                    <div
                      key={member.id}
                      className="group mx-1 flex items-center gap-3 rounded-[16px] px-2 py-3 transition-colors duration-200 hover:bg-[#F7F7FA]"
                    >
                      {/* Avatar */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-[11px] font-bold text-white">
                        {getInitials(member.name)}
                      </div>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-[13px] font-semibold text-gray-900">
                            {member.name}
                          </p>

                          {member.role === "ADMIN" && (
                            <span className="inline-flex shrink-0 rounded-full bg-purple-50 px-2 py-0.5 text-[8px] font-semibold text-purple-600">
                              Admin
                            </span>
                          )}
                        </div>

                        <span
                          className={
                            member.role === "ADMIN"
                              ? "mt-0.5 inline-flex text-[11px] text-gray-400"
                              : "mt-0.5 inline-flex text-[11px] text-gray-400"
                          }
                        >
                          {member.role === "ADMIN" ? "Admin" : "Member"}
                        </span>
                      </div>

                      {/* Actions */}
                      {isCurrentUserAdmin && member.role === "MEMBER" && (
                        <div className="relative shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenActionId((currentId) =>
                                currentId === member.id ? null : member.id,
                              )
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                          >
                            <Icon
                              icon={ICONS.menuDots}
                              className="h-3.5 w-3.5"
                            />
                          </button>

                          {openActionId === member.id && (
                            <div className="absolute right-0 top-8 z-[100] w-[175px] rounded-xl bg-white p-1.5 shadow-[0_8px_25px_rgba(0,0,0,0.10)]">
                              <button
                                type="button"
                                disabled={isPromoting}
                                onClick={() => {
                                  dispatch(
                                    promoteGroupMemberRequest({
                                      groupId: group.id,
                                      targetUserId: member.id,
                                    }),
                                  );

                                  setOpenActionId(null);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-purple-50"
                              >
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-purple-50">
                                  <Icon
                                    icon="solar:crown-star-linear"
                                    className="h-3.5 w-3.5 text-[#6658E8]"
                                  />
                                </div>

                                <span className="text-[10px] font-semibold text-gray-800">
                                  Promote to admin
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {loadMoreLoading && (
                  <div className="flex items-center justify-center py-4">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-200 border-t-[#6658E8]" />
                    <span className="ml-2 text-[10px] font-medium text-gray-400">
                      Loading more members...
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </Dialog>
    </FormProvider>
  );
}

export default GroupMembersDialog;
