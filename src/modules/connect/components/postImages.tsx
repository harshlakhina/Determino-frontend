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
      <div className="relative w-full select-none overflow-hidden rounded-xl bg-background-secondary">
        {hasMultipleImages && (
          <div className="pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-semibold tracking-wide text-white">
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
              className="w-full shrink-0 snap-center snap-always"
            >
              <img
                src={image.url}
                alt={image.fileName}
                className="max-h-[380px] w-full object-contain"
                loading="lazy"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {hasMultipleImages && (
          <div className="pointer-events-none absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`${goToImageLabel} ${index + 1}`}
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
