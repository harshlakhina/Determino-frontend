import { Icon } from "@iconify/react";

import { ICONS } from "@/common/constants/icons";
import { STRINGS } from "@/common/constants/string";
import ContactForm from "../components/contactForm";
import SEO from "@/common/components/seo";
import { useAppSelector } from "@/common/hooks/reduxHooks";

export default function ContactUs() {
  const contact = STRINGS.contact;
  const createContactLoading = useAppSelector(
    (state) => state.contact.createContactLoading,
  );

  return (
    <>
      <SEO
        title="Contact Us | Determino"
        description="Get in touch with Determino for support, questions, or feedback. We're here to help you with your preparation and community experience."
        path="/contacts"
      />
      <main className="min-h-screen bg-background-primary">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Page heading */}
          <section className="mb-10 max-w-2xl sm:mb-14">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
              {contact.eyebrow}
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
              {contact.title}
            </h1>

            <p className="mt-4 text-base leading-7 text-text-secondary sm:text-lg">
              {contact.description}
            </p>
          </section>

          {/* Form and support information */}
          <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
            <ContactForm isLoading={createContactLoading} />

            <aside className="flex flex-col gap-7">
              <section className="rounded-2xl border border-border-default bg-background-secondary p-5 sm:p-7">
                <h2 className="text-xl font-semibold text-text-primary">
                  {contact.supportTitle}
                </h2>

                <div className="mt-6 flex flex-col gap-6">
                  {contact.supportItems.map((item, index) => {
                    const supportIcons = [
                      ICONS.questionTab,
                      ICONS.users,
                      ICONS.message,
                    ];

                    return (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-background-card text-primary-600">
                          <Icon
                            icon={supportIcons[index]}
                            width={20}
                            height={20}
                            aria-hidden="true"
                          />
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-text-primary">
                            {item.title}
                          </h3>

                          <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Email support */}
              <section className="rounded-2xl border border-border-default bg-background-card p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background-secondary text-primary-600">
                    <Icon
                      icon={ICONS.send}
                      width={20}
                      height={20}
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="font-semibold text-text-primary">
                    Email support
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-6 text-text-secondary">
                  {contact.emailBoxDescription}
                </p>

                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="mt-3 inline-block break-all text-sm font-semibold text-primary-600 transition hover:underline"
                >
                  {contact.supportEmail}
                </a>
              </section>
            </aside>
          </div>

          {/* Reassurance section */}
          <section className="mt-10 rounded-2xl border border-border-default bg-background-secondary px-6 py-8 text-center sm:mt-14 sm:px-10 sm:py-10">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-border-default bg-background-card text-primary-600">
              <Icon
                icon={ICONS.heart}
                width={22}
                height={22}
                aria-hidden="true"
              />
            </div>

            <h2 className="mt-4 text-xl font-semibold text-text-primary">
              {contact.reassuranceTitle}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-text-secondary">
              {contact.reassuranceDescription}
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
