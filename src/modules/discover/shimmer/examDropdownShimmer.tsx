function ExamDropdownShimmer() {
  return (
    <div className="space-y-1 px-1.5 pb-1.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="h-9 w-full animate-pulse rounded-lg bg-background-secondary"
        />
      ))}
    </div>
  );
}

export default ExamDropdownShimmer;
