import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { IMAGES } from "@/common/constants/images";
import { ICONS } from "@/common/constants/icons";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/common/constants/routes";
import { STRINGS } from "@/common/constants/string";
import { useAppDispatch, useAppSelector } from "@/common/hooks/reduxHooks";
import { checkCurrentSessionRequest, startFocusSessionRequest } from "../slice";
import Loader from "@/common/components/loader";
import LoadingButton from "@/common/components/loadingButton";

const setupStrings = STRINGS.home.focus.setup;

const durations = [
  {
    id: 25,
    title: "25 Minutes",
    subtitle: "Pomodoro",
  },
  {
    id: 45,
    title: "45 Minutes",
    subtitle: "Deep Focus",
  },
  {
    id: 60,
    title: "60 Minutes",
    subtitle: "Long Session",
  },
  {
    id: 90,
    title: "90 Minutes",
    subtitle: "Power Focus",
  },
  {
    id: 0,
    title: "Custom",
    subtitle: "Set your own time",
  },
];

function FocusSetup() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, data, focusSessionLoading, focusSessionSuccess } =
    useAppSelector((state) => state.focus);
  const [selected, setSelected] = useState(25);
  const [customHours, setCustomHours] = useState(1);
  const [customMinutes, setCustomMinutes] = useState(30);

  const totalCustomMinutes = customHours * 60 + customMinutes;
  const customDurationLabel = `${customHours}h ${customMinutes
    .toString()
    .padStart(2, "0")}m`;

  const updateCustomTime = (type: "hours" | "minutes", step: number) => {
    if (type === "hours") {
      setCustomHours((current) => Math.min(12, Math.max(0, current + step)));
      return;
    }

    setCustomMinutes((current) => {
      const nextMinutes = current + step;

      if (nextMinutes > 59) {
        setCustomHours((currentHours) => Math.min(12, currentHours + 1));
        return 0;
      }

      if (nextMinutes < 0) {
        setCustomHours((currentHours) => {
          if (currentHours === 0) {
            return 0;
          }

          return currentHours - 1;
        });

        return customHours === 0 ? 0 : 59;
      }

      return nextMinutes;
    });
  };

  useEffect(() => {
    dispatch(checkCurrentSessionRequest());
  }, [dispatch]);

  useEffect(() => {
    if (!loading && data) {
      navigate(ROUTES.focusSession);
    }
  }, [loading, data, navigate]);

  useEffect(() => {
    if (focusSessionSuccess) {
      navigate(ROUTES.focusSession, { replace: true });
    }
  }, [focusSessionSuccess, navigate]);

  if (loading) {
    return <Loader />;
  }

  function handleFocusSessionBtn() {
    dispatch(
      startFocusSessionRequest({
        plannedDurationMinutes: selected === 0 ? totalCustomMinutes : selected,
      }),
    );
  }

  return (
    <main className="min-h-screen bg-background-secondary px-4 py-6 sm:px-6 lg:px-10">
      <div
        className={`mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row ${
          selected === 0 ? "lg:gap-6" : "lg:gap-20"
        }`}
      >
        {/* Left Side */}
        <section
          className={`w-full ${selected === 0 ? "lg:w-1/3" : "lg:w-1/2"}`}
        >
          <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {setupStrings.title}
          </h1>

          <p className="mt-2 max-w-md text-sm text-text-secondary">
            {setupStrings.description}
          </p>

          <div className="mt-6 space-y-3">
            {durations.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 transition-all duration-200 sm:px-5
                ${
                  selected === item.id
                    ? "border-primary-600 bg-primary-50 shadow-sm"
                    : "border-border-light bg-background-card hover:border-primary-200 hover:bg-background-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50">
                    <Icon
                      icon="solar:clock-circle-linear"
                      width={18}
                      className="text-primary-600"
                    />
                  </div>

                  <div className="text-left">
                    <h3 className="text-sm font-semibold text-text-primary sm:text-base">
                      {item.title}
                    </h3>

                    <p className="text-xs text-text-secondary">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Radio */}
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition
                  ${
                    selected === item.id
                      ? "border-primary-600"
                      : "border-border-strong"
                  }`}
                >
                  {selected === item.id && (
                    <div className="h-2.5 w-2.5 rounded-full bg-primary-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {selected === 0 && (
          <section className="w-full lg:w-1/3">
            <div className="rounded-2xl border border-border-light bg-background-card p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-bold tracking-tight text-text-primary">
                {setupStrings.customTitle}
              </h2>

              <p className="mt-2 text-sm text-text-secondary">
                {setupStrings.customDescription}
              </p>

              <div className="mt-6 rounded-xl border border-border-light p-5 text-center">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                  <div>
                    <p className="text-xs font-semibold text-text-primary">
                      {setupStrings.hours}
                    </p>
                    <button
                      type="button"
                      onClick={() => updateCustomTime("hours", 1)}
                      className="mx-auto mt-4 flex h-8 w-8 items-center justify-center rounded-full text-primary-600 hover:bg-primary-50"
                      aria-label="Increase hours"
                    >
                      <Icon icon="solar:alt-arrow-up-linear" width={22} />
                    </button>
                    <p className="mt-3 text-5xl font-bold text-primary-700">
                      {customHours.toString().padStart(2, "0")}
                    </p>
                    <button
                      type="button"
                      onClick={() => updateCustomTime("hours", -1)}
                      className="mx-auto mt-3 flex h-8 w-8 items-center justify-center rounded-full text-primary-600 hover:bg-primary-50"
                      aria-label="Decrease hours"
                    >
                      <Icon icon="solar:alt-arrow-down-linear" width={22} />
                    </button>
                  </div>

                  <p className="pt-6 text-5xl font-bold text-primary-700">:</p>

                  <div>
                    <p className="text-xs font-semibold text-text-primary">
                      {setupStrings.minutes}
                    </p>
                    <button
                      type="button"
                      onClick={() => updateCustomTime("minutes", 5)}
                      className="mx-auto mt-4 flex h-8 w-8 items-center justify-center rounded-full text-primary-600 hover:bg-primary-50"
                      aria-label="Increase minutes"
                    >
                      <Icon icon="solar:alt-arrow-up-linear" width={22} />
                    </button>
                    <p className="mt-3 text-5xl font-bold text-primary-700">
                      {customMinutes.toString().padStart(2, "0")}
                    </p>
                    <button
                      type="button"
                      onClick={() => updateCustomTime("minutes", -5)}
                      className="mx-auto mt-3 flex h-8 w-8 items-center justify-center rounded-full text-primary-600 hover:bg-primary-50"
                      aria-label="Decrease minutes"
                    >
                      <Icon icon="solar:alt-arrow-down-linear" width={22} />
                    </button>
                  </div>
                </div>

                <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-xs font-medium text-text-secondary">
                  <Icon icon="solar:clock-circle-linear" width={14} />
                  {setupStrings.sessionDurationLabel}{" "}
                  <span className="font-semibold text-primary-700">
                    {customDurationLabel}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-text-primary">
                  {setupStrings.suggestedTitle}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {[60, 90, 120, 150, 180].map((minutes) => (
                    <button
                      key={minutes}
                      type="button"
                      onClick={() => {
                        setCustomHours(Math.floor(minutes / 60));
                        setCustomMinutes(minutes % 60);
                      }}
                      className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                        totalCustomMinutes === minutes
                          ? "bg-primary-600 text-white"
                          : "bg-background-secondary text-text-secondary hover:bg-primary-50"
                      }`}
                    >
                      {`${Math.floor(minutes / 60)
                        .toString()
                        .padStart(2, "0")}:${(minutes % 60)
                        .toString()
                        .padStart(2, "0")}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Right Side */}
        <section
          className={`flex w-full items-center justify-center ${
            selected === 0 ? "lg:w-1/3" : "lg:w-1/2"
          }`}
        >
          <div className="w-full max-w-md">
            <img
              src={IMAGES.signUp}
              alt="Focus"
              className="mx-auto w-full max-w-sm object-contain lg:max-w-md"
            />

            <div className="space-y-3 px-2 pt-6 text-center sm:px-6">
              <Icon
                icon="mingcute:quote-left-fill"
                width={28}
                className="mx-auto text-primary-600"
              />

              <p className="mx-auto max-w-sm text-sm font-medium leading-7 text-text-secondary sm:text-base">
                {setupStrings.quoteText}
              </p>

              <p className="text-xs font-medium text-text-tertiary">
                {setupStrings.quoteAuthor}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Continue Button */}
      <div className="mx-auto mt-8 max-w-7xl">
        <LoadingButton
          onClick={handleFocusSessionBtn}
          loading={focusSessionLoading}
          loadingText={setupStrings.startLoadingButton}
          leftIcon={
            <Icon icon={ICONS.play} className="text-[24px] text-white" />
          }
        >
          {setupStrings.startButton}
        </LoadingButton>
      </div>
    </main>
  );
}

export default FocusSetup;
