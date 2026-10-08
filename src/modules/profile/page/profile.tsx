import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import ProtectedHeader from "@/common/components/protectedHeader";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import EditProfileDialog from "../components/editProfileDialog";
import PrepMateRequestCard from "../components/prepMateRequestCard";
import PrepMateRequestsDialog from "../components/prepMateRequestsDialog";
import PrepMatesCard from "../components/prepMatesCard";
import PrepMatesDialog from "../components/prepMatesDialog";
import ProfileAboutCard from "../components/profileAboutCard";
import ProfileAccountCard from "../components/profileAccountCard";
import ProfileCard from "../components/profileCard";
import ProfilePostCard from "../components/profilePostCard";
import ProfileQuestionCard from "../components/profileQuestionCard";
import ProfileSavedCard from "../components/profileSavedCard";
import ProfileStatsCard from "../components/profileStatsCard";
import ProfileTabs from "../components/profileTabs";
import SettingsPrivacyDialog from "../components/settingsPrivacyDialog";
import SignOutDialog from "../components/signOutDialog";

import {
  profileTabs,
  type EditProfileFormValues,
  type ProfileTab,
} from "../types";

import { posts, questions, savedPosts } from "../data";

import {
  getAllPendingRequestsRequest,
  getAllPrepmatesRequest,
  getProfileRequest,
  loadMorePrepmatesRequest,
  updateProfileRequest,
} from "../slice";
import { logoutRequest } from "@/modules/auth/slice";

function Profile() {
  const dispatch = useAppDispatch();

  const {
    profile,
    profileLoading,
    profileError,
    prepmates,
    pendingRequests,
    updateProfileLoading,
    loadMoreprepmatesLoading,
    hasMoreprepmates,
    prepmatesPage,
  } = useAppSelector((state) => state.profile);

  const [activeTab, setActiveTab] = useState<ProfileTab>("My Posts");
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isPrepMateRequestsOpen, setIsPrepMateRequestsOpen] = useState(false);
  const [prepMatesOpen, setPrepMatesOpen] = useState(false);
  const [isSignOutDialogOpen, setIsSignOutDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setIsSettingsDialogOpen] = useState(false);

  const methods = useForm<EditProfileFormValues>({
    defaultValues: {
      firstName: profile?.profile.firstName,
      lastName: profile?.profile.lastName,
      bio: profile?.profile.bio,
    },
  });

  const onSubmit = (data: EditProfileFormValues) => {
    dispatch(updateProfileRequest(data));
  };

  useEffect(() => {
    dispatch(getProfileRequest());
    dispatch(getAllPrepmatesRequest());
    dispatch(getAllPendingRequestsRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!profile) {
      return;
    }

    methods.reset({
      firstName: profile.profile.firstName,
      lastName: profile.profile.lastName,
      bio: profile.profile.bio ?? "",
    });
  }, [profile, methods]);

  useEffect(() => {
    if (!profile) {
      return;
    }

    setIsEditProfileOpen(false);
  }, [profile]);

  const handleLoadMorePrepmates = () => {
    if (!hasMoreprepmates || loadMoreprepmatesLoading) {
      return;
    }

    dispatch(
      loadMorePrepmatesRequest({
        page: prepmatesPage + 1,
        limit: 10,
      }),
    );
  };

  if (profileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-primary px-4">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />

          <p className="mt-3 text-sm text-text-secondary">Loading Profile...</p>
        </div>
      </div>
    );
  }

  if (profileError) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="rounded-2xl border border-error-100 bg-error-50 px-6 py-5 text-center">
          <p className="text-sm font-medium text-error-600">{profileError}</p>
        </div>
      </main>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <FormProvider {...methods}>
      <main className="min-h-screen pb-6">
        {/* Common Header */}
        <ProtectedHeader />

        <div className="pt-20 grid min-w-0 grid-cols-1 gap-4 px-3 py-2 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)]">
          {/* Left Section */}
          <section className="min-w-0 space-y-4">
            <ProfileCard
              profile={profile}
              onEditProfile={() => setIsEditProfileOpen(true)}
            />

            <ProfileStatsCard profile={profile} />

            <div className="min-w-0">
              <ProfileTabs
                tabs={profileTabs}
                activeTab={activeTab}
                onChange={setActiveTab}
              />

              <h2 className="mb-4 mt-7 text-lg font-bold text-text-secondary">
                {activeTab === "My Posts"
                  ? "Posts you've shared"
                  : activeTab === "My Questions"
                    ? "Questions you've asked"
                    : "Saved posts"}
              </h2>

              {activeTab === "My Posts" && (
                <div className="space-y-4">
                  {posts.map((post) => (
                    <ProfilePostCard key={post.id} post={post} />
                  ))}
                </div>
              )}

              {activeTab === "My Questions" && (
                <div className="space-y-4">
                  {questions.map((question) => (
                    <ProfileQuestionCard
                      key={question.id}
                      question={question}
                    />
                  ))}
                </div>
              )}

              {activeTab === "Saved" && (
                <div className="space-y-4">
                  {savedPosts.map((post) => (
                    <ProfileSavedCard key={post.id} post={post} />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Right Section */}
          <section className="min-w-0 space-y-4">
            <PrepMateRequestCard
              pendingRequests={pendingRequests}
              onViewAll={() => setIsPrepMateRequestsOpen(true)}
            />

            <PrepMatesCard
              prepMates={prepmates}
              onViewAll={() => setPrepMatesOpen(true)}
            />

            <ProfileAboutCard profileData={profile} />

            <ProfileAccountCard
              onSettings={() => setIsSettingsDialogOpen(true)}
              onLogout={() => setIsSignOutDialogOpen(true)}
            />
          </section>
        </div>

        {/* Edit Profile */}
        <EditProfileDialog
          open={isEditProfileOpen}
          onClose={() => setIsEditProfileOpen(false)}
          onSubmit={onSubmit}
          methods={methods}
          isUpdateProfileLoading={updateProfileLoading}
        />

        {/* PrepMate Requests */}
        <PrepMateRequestsDialog
          open={isPrepMateRequestsOpen}
          onClose={() => setIsPrepMateRequestsOpen(false)}
          pendingRequests={pendingRequests}
        />

        {/* PrepMates */}
        <PrepMatesDialog
          open={prepMatesOpen}
          onClose={() => setPrepMatesOpen(false)}
          prepMates={prepmates}
          loadMoreLoading={loadMoreprepmatesLoading}
          hasMore={hasMoreprepmates}
          onLoadMore={handleLoadMorePrepmates}
        />

        {/* Sign Out */}
        <SignOutDialog
          open={isSignOutDialogOpen}
          onClose={() => setIsSignOutDialogOpen(false)}
          onConfirm={() => {
            setIsSignOutDialogOpen(false);
            // logout logic
            dispatch(logoutRequest());
          }}
        />

        {/* Settings */}
        <SettingsPrivacyDialog
          open={isSettingsDialogOpen}
          onClose={() => setIsSettingsDialogOpen(false)}
        />
      </main>
    </FormProvider>
  );
}

export default Profile;
