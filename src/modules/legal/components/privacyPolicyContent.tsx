import { STRINGS } from "@/common/constants/string";
import PrivacyPolicySection from "./privacyPolicySection";

function PrivacyPolicyContent() {
  const { contact } = STRINGS;
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-8 border-b border-neutral-200 pb-8">
        <h1 className="mb-5 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Privacy Policy
        </h1>

        <div className="space-y-4 text-sm leading-7 text-neutral-600 sm:text-base">
          <p>
            Welcome to Determino, a platform designed to help government exam
            aspirants connect with one another, share knowledge, ask questions,
            and support each other during their preparation journey.
          </p>
          <p>
            Your privacy matters to us. This Privacy Policy explains what
            information we may collect, how we use it, how it may be shared, and
            the choices available to you when using Determino.
          </p>
          <p>
            By using Determino, you acknowledge that you have read this Privacy
            Policy.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        <PrivacyPolicySection id="introduction" number={1} title="Introduction">
          <p>
            Welcome to Determino, a platform designed to help government exam
            aspirants connect, share knowledge, ask questions, and support each
            other during their preparation journey.
          </p>
          <p>
            Your privacy matters to us. This Policy explains what information we
            may collect, how we use it, how it may be shared, and the choices
            available to you.
          </p>
          <p>
            By using Determino, you acknowledge that you have read this Policy.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="about-determino"
          number={2}
          title="About Determino"
        >
          <p>
            Determino is currently operated by two individuals and is intended
            to provide a supportive learning community for government exam
            aspirants.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="information-we-collect"
          number={3}
          title="Information We Collect"
        >
          <p>
            We may collect the following categories of information when you
            create an account and use Determino.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.1 Account Information
          </h3>
          <p>When you register or sign in, we may collect:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>First name and last name.</li>
            <li>Email address.</li>
            <li>
              Password, stored in hashed form when you register using a
              password.
            </li>
            <li>Basic profile information provided through Google sign-in.</li>
          </ul>
          <p>
            When you use Google sign-in, Google may process information
            according to its own privacy practices.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.2 Profile and Exam Information
          </h3>
          <p>We may collect:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Profile photo.</li>
            <li>Exam and preparation details.</li>
            <li>Aspirant status and preparation progress.</li>
            <li>Other profile information you choose to provide.</li>
          </ul>
          <p>
            Some profile information may be visible to other users, as described
            in the section on information visibility.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.3 Posts and User-Generated Content
          </h3>
          <p>We may collect and store:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Posts and questions.</li>
            <li>Comments and replies.</li>
            <li>Images and other content you upload.</li>
            <li>Other information you choose to share through the platform.</li>
          </ul>
          <p>
            You are responsible for the content you submit and should avoid
            sharing sensitive personal information publicly.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.4 PrepMate Connections and Chat
          </h3>
          <p>We may process:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>PrepMate requests and their status.</li>
            <li>Accepted connections.</li>
            <li>Private chat messages and related conversation information.</li>
            <li>Information needed to deliver messages and notifications.</li>
          </ul>
          <p>
            Private chat is intended for users who have accepted each other's
            PrepMate requests.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.5 Study Activity
          </h3>
          <p>
            We may collect and store information such as study hours, activity
            records, and related preparation progress to provide study-tracking
            and progress features.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.6 Technical and Usage Information
          </h3>
          <p>
            Technical information may be processed as necessary to operate and
            secure the platform. This may include:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>IP address and device or browser information.</li>
            <li>Usage logs and error information.</li>
            <li>Information associated with authentication and security.</li>
            <li>Cookies or similar technologies, where used.</li>
          </ul>
          <p>
            The specific technical information collected depends on the
            platform's implementation and configuration.
          </p>

          <h3 className="font-semibold text-text-primary">
            3.7 Approximate Location
          </h3>
          <p>
            Determino may process approximate location information where
            available or necessary for a platform feature. The method of
            obtaining this information is still being determined. We do not
            claim to collect precise device location through this Policy.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="how-we-use-information"
          number={4}
          title="How We Use Your Information"
        >
          <p>We use information for purposes such as:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Creating and managing user accounts.</li>
            <li>Authenticating users and maintaining account security.</li>
            <li>Displaying profiles and helping aspirants connect.</li>
            <li>Managing PrepMate requests and accepted connections.</li>
            <li>Delivering private chat messages and notifications.</li>
            <li>Displaying posts, questions, comments, and uploaded images.</li>
            <li>Recording study hours and preparation activity.</li>
            <li>Maintaining, troubleshooting, and securing the platform.</li>
            <li>Preventing misuse and addressing community issues.</li>
            <li>Responding to account, privacy, and support requests.</li>
          </ul>
          <p>
            We do not currently plan to send marketing or promotional emails. If
            this changes, we will update our practices and this Policy where
            appropriate.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="what-others-can-see"
          number={5}
          title="What Other Users Can See"
        >
          <p>
            Determino is a community platform, and some information is intended
            to be visible to other members.
          </p>
          <h3 className="font-semibold text-text-primary">5.1 Profiles</h3>
          <p>
            User profiles are designed to be visible to other users. Information
            displayed may include your name, profile photo, exam details,
            aspirant status, and other profile information you choose to
            provide.
          </p>
          <p>Please consider what you share on your profile.</p>

          <h3 className="font-semibold text-text-primary">
            5.2 Posts, Questions, and Comments
          </h3>
          <p>
            Posts, questions, and comments are visible to signed-in users
            according to the platform's features and visibility settings.
          </p>
          <p>
            Do not include information in public-facing content that you want to
            keep private.
          </p>

          <h3 className="font-semibold text-text-primary">
            5.3 PrepMate Connections and Private Chat
          </h3>
          <p>
            Private chat is intended for users who have accepted each other's
            PrepMate requests. Your messages are intended for the participants
            in the conversation.
          </p>
          <p>
            Recipients may copy, save, or share information you send them.
            Please communicate carefully.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="how-we-share-information"
          number={6}
          title="How We Share Information"
        >
          <p>
            We do not currently plan to sell users' personal information or
            share it with unrelated parties for their own marketing purposes.
          </p>
          <p>
            We may share or allow processing of information in the following
            circumstances.
          </p>

          <h3 className="font-semibold text-text-primary">
            6.1 Service Providers
          </h3>
          <p>
            We use or plan to use service providers to operate Determino,
            including:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Firebase Hosting</strong> for the frontend.
            </li>
            <li>
              <strong>A VPS hosting provider</strong> for the NestJS backend and
              PostgreSQL database.
            </li>
            <li>
              <strong>Supabase Storage</strong> for profile photos and uploaded
              images.
            </li>
            <li>
              <strong>Resend</strong> for email delivery.
            </li>
            <li>
              <strong>Google</strong> for Google sign-in.
            </li>
            <li>
              Relevant infrastructure providers for real-time communication and
              other platform functions.
            </li>
          </ul>
          <p>
            These providers may process information necessary to deliver their
            services. The precise information each provider handles depends on
            the integration and configuration.
          </p>

          <h3 className="font-semibold text-text-primary">
            6.2 Security and Platform Operations
          </h3>
          <p>
            We may use or disclose information when reasonably necessary to
            protect accounts, investigate misuse, maintain platform security, or
            address technical problems.
          </p>

          <h3 className="font-semibold text-text-primary">
            6.3 Other Circumstances
          </h3>
          <p>
            Information may also be handled where necessary to respond to
            legitimate requests, protect users, or address situations affecting
            the safety and operation of Determino.
          </p>
          <p>
            We have not yet completed verification of all providers'
            data-processing locations. We therefore do not claim that all
            information is stored or processed exclusively in India.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="data-storage-security"
          number={7}
          title="Data Storage and Security"
        >
          <p>
            Determino plans to use PostgreSQL on a VPS for database storage,
            Supabase Storage for images, Firebase Hosting for the frontend, and
            Resend for email delivery.
          </p>
          <p>
            We take steps intended to protect information from unauthorized
            access, misuse, loss, or disclosure. These include password hashing
            and HTTPS for data transmission.
          </p>
          <p>
            No online service or storage system can be guaranteed to be
            completely secure. Users should keep their account credentials
            confidential and contact us if they suspect unauthorized access.
          </p>
          <p>
            The exact backup arrangements, server-log retention, and other
            operational security details are still being determined.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="data-retention"
          number={8}
          title="Data Retention"
        >
          <p>
            We intend to retain personal information while your account is
            active and use it as needed to provide Determino's features.
          </p>
          <p>
            When information is no longer needed, we intend to delete it or
            otherwise handle it appropriately, subject to operational needs and
            necessary retention.
          </p>
          <p>
            The exact retention periods for backups, server logs, and certain
            technical records have not yet been established. As a result, we
            cannot promise that every copy of information will disappear
            immediately after a deletion request.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="account-deletion"
          number={9}
          title="Account Deletion"
        >
          <p>
            If you want to delete your Determino account, you may request
            deletion through our official support email once that address has
            been published.
          </p>
          <p>
            We intend to delete the account's associated posts and chat messages
            as part of the deletion process.
          </p>
          <p>
            We will need to verify the request and process it through the
            available systems. The exact processing time and treatment of
            information in backups or technical logs are still being determined.
          </p>
          <p>
            For now, please contact us using the support details published on
            the platform for assistance with account deletion.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="cookies"
          number={10}
          title="Cookies and Similar Technologies"
        >
          <p>
            Determino's use of cookies and similar technologies depends on its
            frontend, authentication, hosting, and third-party service
            configurations.
          </p>
          <p>
            We have not yet completed verification of the cookies or similar
            technologies used by the platform. We will update this section to
            describe the actual implementation once it has been checked.
          </p>
          <p>
            Your browser may provide settings for managing cookies and certain
            forms of browser storage. Changing these settings may affect some
            platform features.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="google-sign-in"
          number={11}
          title="Google Sign-In"
        >
          <p>Determino offers Google sign-in as an authentication option.</p>
          <p>
            When you use this feature, Google may provide your email address and
            basic profile information according to the permissions requested by
            Determino.
          </p>
          <p>
            Google handles information associated with its services under its
            own privacy practices. You should review Google's privacy
            information if you have questions about how Google processes your
            information.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="children-privacy"
          number={12}
          title="Children's Privacy and Eligibility"
        >
          <p>Determino is intended for users who are at least 16 years old.</p>
          <p>
            We do not intend to offer the platform to children below this
            minimum age. Users should provide accurate information when
            registering.
          </p>
          <p>
            If we become aware that an account does not meet our minimum age
            requirement, we may take appropriate action regarding that account.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="privacy-choices"
          number={13}
          title="Your Choices and Privacy Requests"
        >
          <p>
            You may contact us about your personal information or account,
            including to:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Ask questions about this Privacy Policy.</li>
            <li>Request account deletion.</li>
            <li>
              Raise concerns about information associated with your account.
            </li>
            <li>Seek assistance with privacy-related matters.</li>
          </ul>
          <p>
            Requests should be sent to our official support email once it has
            been established and published.
          </p>
          <p>
            We will make reasonable efforts to review and respond to requests.
            The precise process and timelines for handling requests are still
            being established.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="third-party-services"
          number={14}
          title="Third-Party Services"
        >
          <p>
            Determino relies on third-party services to support hosting,
            storage, authentication, email delivery, and other functions.
          </p>
          <p>
            Those services may have their own privacy practices and operational
            arrangements. Information processed by them may be subject to their
            applicable policies.
          </p>
          <p>
            We encourage users to review the relevant provider information where
            appropriate. We will continue to verify the providers used by
            Determino and how they process information.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="policy-changes"
          number={15}
          title="Changes to This Privacy Policy"
        >
          <p>
            We may update this Privacy Policy as Determino develops, introduces
            new features, or changes how information is handled.
          </p>
          <p>
            When changes are made, we will update the{" "}
            <strong>Last Updated</strong>
            date and may provide a notice on the platform where appropriate.
          </p>
          <p>
            We encourage you to review this page periodically to stay informed
            about our privacy practices.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection id="contact-us" number={16} title="Contact Us">
          <p>
            If you have questions, concerns, or requests relating to this
            Privacy Policy, please contact Determino through its official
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
            <strong>Website:</strong>{" "}
            <a
              href="https://www.determino.in/"
              className="inline-block break-all text-sm font-semibold text-primary-600 transition hover:underline"
            >
              determino.in
            </a>
          </p>
          <p>
            We will make reasonable efforts to respond to privacy-related
            inquiries.
          </p>
        </PrivacyPolicySection>

        <div className="border-t border-neutral-200 pt-6 text-sm leading-7 text-neutral-600">
          Thank you for being part of Determino. We are committed to building a
          supportive learning community while treating users' information
          responsibly.
        </div>
      </div>
    </article>
  );
}

export default PrivacyPolicyContent;
