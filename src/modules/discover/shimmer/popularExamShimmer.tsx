function PopularExamShimmer() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-9 w-20 shrink-0 animate-pulse rounded-full bg-background-secondary"
        />
      ))}
    </>
  );
}

export default PopularExamShimmer;
