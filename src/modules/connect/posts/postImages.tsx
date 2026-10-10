import { useRef, useState } from "react";
import type { PostImagesProps } from "../types";

const PostImages = ({ images, goToImageLabel }: PostImagesProps) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!images.length) {
    return null;
  }

  const hasMultipleImages = images.length > 1;

  const handleScroll = () => {
    const element = scrollRef.current;

    if (!element) return;

    setActiveSlide(Math.round(element.scrollLeft / element.clientWidth));
  };

  const goToSlide = (index: number) => {
    const element = scrollRef.current;

    if (!element) return;

    element.scrollTo({
      left: index * element.clientWidth,
      behavior: "smooth",
    });

    setActiveSlide(index);
  };

  return (
    <div className="px-4 pb-1 pt-3 sm:px-5">
      <div className="relative w-full select-none overflow-hidden rounded-xl">
        {hasMultipleImages && (
          <div className="pointer-events-none absolute right-2.5 top-2.5 z-20 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-semibold tracking-wide text-white">
            {activeSlide + 1} / {images.length}
          </div>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div
              key={image.id ?? index}
              className="group relative flex min-h-48 w-full shrink-0 snap-center snap-always items-center justify-center overflow-hidden rounded-xl bg-[#FCFCFF]"
            >
              {/* Loading placeholder */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 animate-pulse bg-gray-100 group-has-[img[data-loaded=true]]:hidden group-has-[img[data-error=true]]:hidden"
              />

              {/* Image error fallback */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 hidden flex-col items-center justify-center gap-2 bg-[#FCFCFF] text-sm text-gray-400 group-has-[img[data-error=true]]:flex"
              >
                <span className="text-2xl">🖼️</span>
                <span>Image unavailable</span>
              </div>

              <img
                src={image.url}
                alt={image.fileName}
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
                draggable={false}
                data-loaded="false"
                onLoad={(event) => {
                  const img = event.currentTarget;
                  img.dataset.loaded = "true";
                  img.dataset.error = "false";
                }}
                onError={(event) => {
                  const img = event.currentTarget;
                  img.dataset.error = "true";
                  img.dataset.loaded = "false";
                }}
                className="relative z-10 max-h-[380px] w-full object-contain opacity-0 transition-opacity duration-300 data-[loaded=true]:opacity-100 data-[error=true]:hidden"
              />
            </div>
          ))}
        </div>

        {hasMultipleImages && (
          <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 z-20 flex items-center justify-center gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`${goToImageLabel} ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className={`pointer-events-auto h-1.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
                    : "w-1.5 bg-white/60 hover:bg-white/90"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostImages;
