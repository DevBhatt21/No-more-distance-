import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const EMAIL = "contact@tryliora.in";

const DELETE_LINK =
  `mailto:${EMAIL}?subject=${encodeURIComponent(
    "Delete my gift"
  )}&body=${encodeURIComponent(
    "Please delete this gift and its photos.\n\nGift link: "
  )}`;

export default function PrivacyPage() {
  useEffect(() => {
    document.title = "Privacy | No More Distance";
  }, []);

  return (
    <div className="app">
      <main className="privacy">
        <a className="privacy-back" href="/">
          <ArrowLeft size={16} aria-hidden="true" />
          Make a gift
        </a>

        <h1>Privacy</h1>

        <p className="privacy-date">
          Last updated 28 December 2026
        </p>

        <p>
          No More Distance is made by Liora. This page explains
          what we keep when you make or open a gift, and how to
          have it deleted.
        </p>

        <h2>Who can see a gift</h2>
        <p>
          Anyone who has a gift's link can open it, and anyone who
          has a photo's link can open that photo. There is no
          password, so only share the link with people you trust.
          Please don't add anything you need to keep secret.
        </p>

        <h2>What we keep</h2>
        <ul>
          <li>
            What you add to a gift: names, messages, memories,
            photo captions and any Spotify link.
          </li>
          <li>
            Your photos. They upload as soon as you choose them, so
            a photo is kept even if you remove it or don't finish
            the gift.
          </li>
          <li>
            Basic technical records, such as IP addresses, which the
            companies that run our website and storage may log to
            keep them working and secure.
          </li>
        </ul>
        <p>
          You don't need an account. We don't sell your information
          or use it for advertising.
        </p>

        <h2>Why we use it</h2>
        <p>
          We use what you add only to create the gift, show it to
          people who have the link, and keep the service safe.
        </p>

        <h2>Companies that help us</h2>
        <ul>
          <li>Supabase stores the gifts and photos.</li>
          <li>Vercel hosts the website.</li>
          <li>
            Google Fonts supplies the lettering, so Google receives
            your IP address when a page loads.
          </li>
        </ul>
        <p>
          These companies may handle information outside your
          country. If you follow a link to Spotify or WhatsApp,
          their own privacy policies apply.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep gifts and photos until someone asks us to delete
          them. We don't promise to store them forever, so keep your
          own copies of anything important.
        </p>

        <h2 id="delete">Delete a gift or photo</h2>
        <p>
          Email <a href={DELETE_LINK}>{EMAIL}</a> with the gift's
          link, and tell us what you'd like removed. You can ask if
          you made the gift, or if you or your photo appear in it. We
          may ask a question or two to check the request. Deleted
          gifts and photos can't be recovered.
        </p>

        <h2>Photos of other people</h2>
        <p>
          Only add photos you have the right to share, and ask the
          people in them first. For a photo of a child, ask their
          parent or guardian.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have the right to see,
          correct, download or delete your information. Email us to
          ask. You can also complain to your data protection
          regulator, which in the UK is the{" "}
          <a href="https://ico.org.uk/make-a-complaint/">ICO</a>.
        </p>

        <h2>Contact</h2>
        <p>
          Liora, <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </main>
    </div>
  );
}
