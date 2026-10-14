import { Link } from "react-router-dom";
import TermsOfServiceIntro from "./termsOfServiceIntro";
import TermsOfServiceSection from "./termsOfServiceSection";
import { STRINGS } from "@/common/constants/string";

function TermsOfServiceContent() {
  const { contact } = STRINGS;

  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <TermsOfServiceIntro />

      <div className="space-y-10 text-sm leading-7 text-neutral-600 sm:text-base">
        <TermsOfServiceSection
          id="welcome-to-determino"
          number={1}
          title="Welcome to Determino"
        >
          <p>
            Welcome to Determino, a platform created to help government exam
            aspirants connect, learn together, share knowledge, and support one
            another throughout their preparation journey.
          </p>
          <p>
            By accessing or using Determino, you agree to these Terms of
            Service. If you do not agree with these terms, please do not use the
            platform.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="about-determino"
          number={2}
          title="About Determino"
        >
          <p>
            Determino is currently operated by two individuals and is intended
            to provide a supportive community for government exam aspirants.
          </p>
          <p>
            <strong>Platform:</strong> Determino
          </p>
          <p>
            <strong>Website:</strong>
            <Link
              to="https://www.determino.in/"
              className="inline-block break-all text-sm font-semibold text-primary-600 transition hover:underline"
            >
              determino.in
            </Link>
          </p>
          <p>
            <strong>Contact Email:</strong>
            <a
              href={`mailto:${contact.supportEmail}`}
              className="inline-block break-all text-sm font-semibold text-primary-600 transition hover:underline"
            >
              {contact.supportEmail}
            </a>
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="eligibility-registration"
          number={3}
          title="Eligibility and Account Registration"
        >
          <p>To use Determino, you must be at least 16 years old.</p>
          <p>When creating an account, you agree to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Provide accurate and up-to-date information.</li>
            <li>Use your own identity and not impersonate another person.</li>
            <li>Keep your login credentials secure.</li>
            <li>
              Be responsible for activities carried out through your account.
            </li>
            <li>Update your information when necessary.</li>
          </ul>
          <p>
            You must not create accounts for deceptive purposes or use another
            person's account without permission.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="community-guidelines"
          number={4}
          title="Community Guidelines"
        >
          <p>
            Determino is intended to be a respectful and supportive learning
            environment.
          </p>
          <p>When using the platform, you agree not to:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Harass, threaten, bully, or abuse other users.</li>
            <li>
              Share hateful, discriminatory, misleading, or harmful content.
            </li>
            <li>
              Impersonate another person or misrepresent your qualifications or
              achievements.
            </li>
            <li>Share spam, scams, or unsolicited promotional content.</li>
            <li>
              Distribute content that violates another person's privacy or
              rights.
            </li>
            <li>
              Use the platform for unlawful, fraudulent, or malicious
              activities.
            </li>
            <li>
              Attempt to disrupt the platform, access other users' accounts, or
              misuse its features.
            </li>
          </ul>
          <p>
            You are responsible for the content you share and the way you
            interact with other members.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="prepmate-connections"
          number={5}
          title="PrepMate Connections and Private Chat"
        >
          <p>
            Determino allows users to connect with other aspirants through
            PrepMate requests.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              A PrepMate connection is established only when the request is
              accepted.
            </li>
            <li>
              Private chats are available only between users who have accepted
              each other's PrepMate requests.
            </li>
            <li>
              You should communicate respectfully and protect your personal
              information.
            </li>
            <li>
              You must not misuse private conversations or share another user's
              private messages without appropriate permission.
            </li>
          </ul>
          <p>
            Users should exercise care when interacting with people they meet
            online.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="posts-comments-content"
          number={6}
          title="Posts, Questions, Comments, and Other Content"
        >
          <p>
            Determino allows users to share posts, questions, comments, images,
            messages, and other educational or community-related content.
          </p>
          <p>You are responsible for the content you submit. You agree that:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Your content should be relevant, respectful, and appropriate for
              the community.
            </li>
            <li>
              You must have the necessary rights or permission to share the
              content you upload.
            </li>
            <li>
              You must not post content that infringes another person's
              intellectual property or privacy.
            </li>
            <li>
              You must not present copied material as your own original work.
            </li>
          </ul>
          <p>
            You retain ownership of the content you create. By posting or
            uploading content to Determino, you grant Determino permission to
            host, store, display, and distribute that content as reasonably
            necessary to operate and provide the platform's features.
          </p>
          <p>
            This permission is limited to operating, maintaining, and improving
            Determino's services.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="educational-information"
          number={7}
          title="Educational Information and Exam Guidance"
        >
          <p>
            Determino provides a space for aspirants to exchange knowledge,
            preparation strategies, experiences, and guidance.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Content shared by users represents their own views and
              experiences.
            </li>
            <li>
              Determino does not guarantee that user-provided information,
              answers, or advice is accurate or complete.
            </li>
            <li>
              Exam dates, eligibility criteria, results, notifications, and
              other official information should be verified through the relevant
              official sources.
            </li>
            <li>
              Determino does not guarantee selection, qualification, employment,
              or any particular examination result.
            </li>
          </ul>
          <p>
            Users are responsible for evaluating the information they receive
            and deciding how to use it.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="content-moderation"
          number={8}
          title="Content Moderation and Account Actions"
        >
          <p>
            We want Determino to remain a safe and useful learning community.
          </p>
          <p>
            We may review, remove, restrict, or disable content or features that
            violate these Terms or negatively affect the platform or its users.
          </p>
          <p>
            Depending on the circumstances, we may issue a warning, restrict
            certain activities, suspend an account, or terminate access to
            Determino. These actions may be taken with or without prior notice,
            depending on the seriousness and nature of the situation.
          </p>
          <p>
            We may also take action when necessary to protect users, maintain
            platform security, or prevent misuse.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="intellectual-property"
          number={9}
          title="Intellectual Property"
        >
          <p>
            Determino's name, branding, design, interface, and original platform
            materials belong to their respective owners unless otherwise stated.
          </p>
          <p>
            You may not copy, reproduce, distribute, modify, or commercially use
            Determino's branding or platform materials without appropriate
            permission.
          </p>
          <p>
            Users must respect the ownership rights of others when sharing
            educational notes, images, documents, or other materials.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="platform-availability"
          number={10}
          title="Platform Availability and Changes"
        >
          <p>
            We aim to keep Determino useful and accessible, but uninterrupted
            availability cannot be guaranteed.
          </p>
          <p>
            We may update, modify, introduce, suspend, or discontinue features
            from time to time. The platform may occasionally experience
            maintenance, technical issues, downtime, or temporary loss of
            functionality.
          </p>
          <p>
            We are not responsible for missed opportunities, exam outcomes, or
            other consequences arising from platform interruptions or reliance
            on user-generated information.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="third-party-services"
          number={11}
          title="Third-Party Services"
        >
          <p>
            Determino may rely on third-party services for certain functions,
            such as hosting, authentication, or other technical features.
          </p>
          <p>
            Those services may have their own terms, policies, or availability
            limitations. We are not responsible for disruptions or changes
            caused by services outside our reasonable control.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="account-suspension"
          number={12}
          title="Account Suspension and Deletion"
        >
          <p>You may stop using Determino at any time.</p>
          <p>
            We may suspend or terminate accounts that violate these Terms,
            misuse the platform, or threaten the safety or experience of other
            users.
          </p>
          <p>
            If you want to request account deletion or need assistance with your
            account, please contact us through our official support email. We
            will communicate the available process for handling your request.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection id="privacy" number={13} title="Privacy">
          <p>
            We aim to handle personal information responsibly and use it to
            provide and maintain Determino's services.
          </p>
          <p>
            Our Privacy Policy explains how information is collected, used,
            stored, and managed. By using Determino, you should also review the
            Privacy Policy available on our platform.
          </p>
          <p>
            <strong>Privacy Policy:</strong>{" "}
            <Link
              to="/privacy-policy"
              className="font-medium text-primary-700 underline underline-offset-4 hover:text-primary-800"
            >
              Read our Privacy Policy
            </Link>
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="limitation-responsibility"
          number={14}
          title="Limitation of Responsibility"
        >
          <p>
            Determino is provided as a community and educational support
            platform. We work to maintain a useful experience but cannot
            guarantee that the platform will always be available, error-free,
            secure, or suitable for every user's needs.
          </p>
          <p>
            To the extent permitted by applicable requirements, Determino and
            its operators are not responsible for losses arising from reliance
            on user-generated content, interactions between users, temporary
            platform interruptions, or circumstances beyond our reasonable
            control.
          </p>
          <p>
            Nothing in these Terms is intended to exclude responsibilities that
            cannot appropriately be excluded.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection
          id="changes-to-terms"
          number={15}
          title="Changes to These Terms"
        >
          <p>
            We may update these Terms from time to time as Determino develops.
          </p>
          <p>
            When changes are made, we will update the{" "}
            <strong>Last Updated</strong> date and may provide a notice on the
            platform where appropriate.
          </p>
          <p>
            Your continued use of Determino after updated Terms become effective
            means you accept the revised Terms. If you do not agree with the
            changes, you should stop using the platform.
          </p>
        </TermsOfServiceSection>

        <TermsOfServiceSection id="contact-us" number={16} title="Contact Us">
          <p>
            If you have questions, concerns, or complaints regarding these Terms
            or your use of Determino, please contact us through our official
            support email.
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href={`mailto:${contact.supportEmail}`}
              className="inline-block break-all text-sm font-semibold text-primary-600 transition hover:underline"
            >
              {contact.supportEmail}
            </a>
          </p>
          <p>
            We will make reasonable efforts to review and respond to your
            concerns.
          </p>
        </TermsOfServiceSection>

        <div className="border-t border-neutral-200 pt-6">
          Thank you for being part of Determino. We hope to make your exam
          preparation journey more connected, supportive, and productive.
        </div>
      </div>
    </article>
  );
}

export default TermsOfServiceContent;
