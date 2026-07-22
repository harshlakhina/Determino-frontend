function Loader() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background-secondary px-5 py-10">
      <div className="flex flex-col items-center gap-4">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-primary-100 border-t-primary-600" />

        {/* <p className="text-sm font-semibold text-text-secondary">
          {STRINGS.onBoarding.loading}
        </p> */}
      </div>
    </main>
  );
}

export default Loader;
