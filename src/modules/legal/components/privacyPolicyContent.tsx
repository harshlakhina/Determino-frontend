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
        <PrivacyPolicySection
          id="about-determino"
          number={1}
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
          number={2}
          title="Information We Collect"
        >
          <p>
            We may collect the following categories of information when you
            create an account and use Determino.
          </p>

          <h3 className="font-semibold text-text-primary">
            2.1 Account Information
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
            2.2 Profile and Exam Information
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
            2.3 Posts and User-Generated Content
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
            2.4 PrepMate Connections and Chat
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
            2.5 Study Activity
          </h3>
          <p>
            We may collect and store information such as study hours, activity
            records, and related preparation progress to provide study-tracking
            and progress features.
          </p>

          <h3 className="font-semibold text-text-primary">
            2.6 Technical and Usage Information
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
            2.7 Approximate Location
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
          number={3}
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
          number={4}
          title="What Other Users Can See"
        >
          <p>
            Determino is a community platform, and some information is intended
            to be visible to other members.
          </p>
          <h3 className="font-semibold text-text-primary">4.1 Profiles</h3>
          <p>
            User profiles are designed to be visible to other users. Information
            displayed may include your name, profile photo, exam details,
            aspirant status, and other profile information you choose to
            provide.
          </p>
          <p>Please consider what you share on your profile.</p>

          <h3 className="font-semibold text-text-primary">
            4.2 Posts, Questions, and Comments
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
            4.3 PrepMate Connections and Private Chat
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
          number={5}
          title="How We Share Information"
        >
          <p>
            We do not currently plan to sell users' personal information or
            share it with unrelated parties for their own marketing purposes.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="data-storage-security"
          number={6}
          title="Data Security"
        >
          <p>
            We take reasonable technical and organizational measures designed to
            protect your personal information against unauthorized access,
            alteration, disclosure, loss, and misuse. These measures include
            hashing account passwords before storing them and using HTTPS to
            protect information transmitted between your device and our
            services.
          </p>
          <p>
            We may rely on third-party service providers to support the
            operation of Determino, including hosting, data storage, and email
            delivery. These providers may process information on our behalf as
            necessary to provide their services
          </p>
          <p>
            Although we take steps to protect your information, no method of
            electronic transmission or storage is completely secure. You are
            responsible for keeping your account credentials confidential.
            Please contact us if you suspect unauthorized access to your
            account.
          </p>
          <p>
            We retain personal information for as long as necessary to provide
            our services and for other legitimate purposes described in this
            Privacy Policy, subject to applicable requirements. Our backup,
            log-retention, and data-deletion practices will be managed in
            accordance with our operational policies.
          </p>
        </PrivacyPolicySection>

        <PrivacyPolicySection
          id="data-retention"
          number={7}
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
          number={8}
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
          id="google-sign-in"
          number={9}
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
          number={10}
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
          number={11}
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
          id="policy-changes"
          number={12}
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

        <PrivacyPolicySection id="contact-us" number={13} title="Contact Us">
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
