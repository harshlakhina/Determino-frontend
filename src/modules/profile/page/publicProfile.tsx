import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { useNavigate, useParams } from "react-router-dom";

import { ICONS } from "@/common/constants/icons";
import { IMAGES } from "@/common/constants/images";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import { getPublicProfileRequest, sendConnectionRequest } from "../slice";
import PublicProfileCard from "../components/publicProfileCard";
import PublicProfileAboutCard from "../components/publicProfileAboutCard";
import PublicProfilePost from "../components/publicProfilePost";
import PublicProfileQuestion from "../components/publicProfileQuestion";

function PublicProfile() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { userId } = useParams<{ userId: string }>();

  const [activeTab, setActiveTab] = useState<"post" | "question">("question");

  const { publicProfile, publicProfileLoading, publicProfileError } =
    useAppSelector((state) => state.profile);

  useEffect(() => {
    if (!userId) return;

    dispatch(getPublicProfileRequest(userId));
  }, [dispatch, userId]);

  const handleAddPrepMate = () => {
    if (!userId) return;

    dispatch(sendConnectionRequest(userId));
  };

  if (publicProfileLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-primary px-4">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />

          <p className="mt-3 text-sm text-text-secondary">Loading Profile...</p>
        </div>
      </div>
    );
  }

  if (publicProfileError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4">
        <p className="text-sm font-semibold text-text-primary">
          Unable to load profile
        </p>

        <p className="text-center text-sm text-text-secondary">
          {publicProfileError}
        </p>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!publicProfile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between border-b border-border-light bg-background-primary/95 px-3 backdrop-blur-sm">
        <div className="flex shrink-0 items-center gap-2">
          <img
            src={IMAGES.logo}
            className="h-9 w-8 rounded-xl object-cover"
            alt={STRINGS.app.name}
          />

          <p className="hidden text-lg font-bold leading-none text-text-primary sm:block">
            {STRINGS.app.name}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition-colors duration-200 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <Icon icon={ICONS.notification} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>

          <button
            type="button"
            aria-label="Messages"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-text-primary transition-colors duration-200 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <Icon icon={ICONS.message} className="text-xl" />

            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-600" />
          </button>
        </div>
      </header>

      {/* Back Button */}
      <div className="px-3 py-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors duration-200 hover:bg-primary-50 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-200"
        >
          <Icon icon={ICONS.leftArrow} className="text-lg" />

          <span>Back to Search results</span>
        </button>
      </div>

      {/* Profile */}
      <div className="flex flex-col gap-6  lg:flex-row lg:items-start px-3 pb-1 sm:px-4">
        {/* Public Profile - 65% */}
        <div className="w-full lg:w-[70%]">
          <PublicProfileCard
            publicProfile={publicProfile}
            onAddPrepMate={handleAddPrepMate}
          />
        </div>

        {/* About - 35% */}
        <div className="w-full lg:w-[30%]">
          <PublicProfileAboutCard publicProfile={publicProfile} />
        </div>
      </div>

      {/* Feed Tabs */}
      <div className="border-b border-border-light px-3 sm:px-4">
        <div className="flex w-full sm:w-fit">
          <button
            type="button"
            onClick={() => setActiveTab("question")}
            className={`relative flex-1 px-4 py-3 text-sm font-semibold transition sm:flex-none sm:px-6 ${
              activeTab === "question"
                ? "text-primary-600"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Questions
            {activeTab === "question" && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary-600" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("post")}
            className={`relative flex-1 px-4 py-3 text-sm font-semibold transition sm:flex-none sm:px-6 ${
              activeTab === "post"
                ? "text-primary-600"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Posts
            {activeTab === "post" && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary-600" />
            )}
          </button>
        </div>
      </div>

      <div className="px-3 pt-4 pb-6 sm:px-4">
        {activeTab === "post" && (
          <PublicProfilePost userId={userId || publicProfile.id} />
        )}

        {activeTab === "question" && (
          <PublicProfileQuestion userId={userId || publicProfile.id} />
        )}
      </div>
    </div>
  );
}

export default PublicProfile;
