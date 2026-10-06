import { Icon } from "@iconify/react";

import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";

import DiscoverCard from "./discoverCard";
import DiscoverCardShimmer from "../shimmer/discoverCardShimmer";
import type { DiscoverListProps } from "../types";
import { acceptConnectionRequest, sendConnectionRequest } from "../slice";

function DiscoverList({ searchTypingLoading }: DiscoverListProps) {
  const dispatch = useAppDispatch();
  const {
    discoverData,
    discoverLoading,
    acceptConnectionLoading,
    sendConnectionLoading,
  } = useAppSelector((state) => state.discover);

  const handleAcceptConnection = (connectionId: string) => {
    dispatch(acceptConnectionRequest(connectionId));
  };

  const handleSendConnection = (receiverId: string) => {
    dispatch(sendConnectionRequest(receiverId));
  };

  const showLoading = searchTypingLoading || discoverLoading;

  return (
    <section className="px-4 pb-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {showLoading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <DiscoverCardShimmer key={index} />
          ))
        ) : discoverData.length > 0 ? (
          discoverData.map((data) => {
            const connectionId = data.connection.connectionId;
            const receiverId = data.user.id;

            const isAcceptLoading = connectionId
              ? acceptConnectionLoading[connectionId]
              : false;

            const isSendConnectionLoading = receiverId
              ? sendConnectionLoading[receiverId]
              : false;

            return (
              <DiscoverCard
                key={data.user.id}
                data={data}
                onAcceptConnection={handleAcceptConnection}
                isStatusLoading={isAcceptLoading}
                isSendLoading={isSendConnectionLoading}
                onSendConnection={handleSendConnection}
              />
            );
          })
        ) : (
          <div className="col-span-full flex min-h-[360px] items-center justify-center px-4">
            <div className="flex max-w-lg flex-col items-center text-center">
              {/* Icon */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary-100 bg-primary-50">
                <Icon
                  icon="mdi:account-search-outline"
                  className="text-[38px] text-primary-500"
                />
              </div>

              {/* Heading */}
              <h3 className="text-[22px] font-bold tracking-tight text-text-primary">
                No PrepMates found
              </h3>

              {/* Description */}
              <p className="mt-3 max-w-md text-[14px] leading-6 text-text-secondary">
                We couldn't find any study partners matching your selected exam.
                Try exploring another exam to discover more PrepMates.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default DiscoverList;
