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
import { ProfileMyPost } from "../posts";
import { ProfileMyQuestion } from "../questions";
import { ProfileSaved } from "../saved";
import ProfileStatsCard from "../components/profileStatsCard";
import ProfileTabs from "../components/profileTabs";
import SettingsPrivacyDialog from "../components/settingsPrivacyDialog";
import SignOutDialog from "../components/signOutDialog";

import {
  profileTabs,
  type EditProfileFormValues,
  type ProfileTab,
} from "../types";

import {
  getAllPendingRequestsRequest,
  getAllPrepmatesRequest,
  getProfileRequest,
  loadMorePendingRequests,
  loadMorePrepmatesRequest,
  updateProfileRequest,
} from "../slice";
import { logoutRequest } from "@/modules/auth/slice";
import ProfileNetworkCard from "../components/profileNetworkCard";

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
    loadMorePendingRequestsLoading,
    hasMorePendingRequests,
    pendingRequestsPage,
    hasMoreprepmates,
    prepmatesPage,
  } = useAppSelector((state) => state.profile);

  const [activeTab, setActiveTab] = useState<ProfileTab>("My Questions");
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

  const handleLoadMorePendingRequests = () => {
    if (!hasMorePendingRequests || loadMorePendingRequestsLoading) {
      return;
    }

    dispatch(
      loadMorePendingRequests({
        page: pendingRequestsPage + 1,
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

            {/* Mobile only */}
            <div className="lg:hidden">
              <ProfileNetworkCard
                requestsCount={pendingRequests.length}
                prepMatesCount={prepmates.length}
                onOpenRequests={() => setIsPrepMateRequestsOpen(true)}
                onOpenPrepMates={() => setPrepMatesOpen(true)}
              />
            </div>

            <div className="min-w-0 flex flex-col gap-6">
              <ProfileTabs
                tabs={profileTabs}
                activeTab={activeTab}
                onChange={setActiveTab}
              />

              {activeTab === "My Posts" && <ProfileMyPost />}

              {activeTab === "My Questions" && <ProfileMyQuestion />}

              {activeTab === "Saved" && <ProfileSaved />}
            </div>
          </section>

          {/* Right Section */}
          <section className="min-w-0 space-y-4">
            <div className="hidden space-y-4 lg:block">
              <PrepMateRequestCard
                pendingRequests={pendingRequests}
                onViewAll={() => setIsPrepMateRequestsOpen(true)}
              />

              <PrepMatesCard
                prepMates={prepmates}
                onViewAll={() => setPrepMatesOpen(true)}
              />

              <ProfileAboutCard profileData={profile} />
            </div>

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
          loadMoreLoading={loadMorePendingRequestsLoading}
          hasMore={hasMorePendingRequests}
          onLoadMore={handleLoadMorePendingRequests}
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
          isEmailVerified={profile.isEmailVerified}
        />
      </main>
    </FormProvider>
  );
}

export default Profile;
