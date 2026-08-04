import type { Metadata } from "next";
import LegalShell from "@/components/legal/LegalShell";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${LEGAL.appName} handles your photos and data.`,
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        This policy explains what {LEGAL.appName} (the Android app{" "}
        <code>{LEGAL.androidPackage}</code>, &ldquo;the app&rdquo;) does with
        your information. The app is published by {LEGAL.publisher}
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;), who is the controller of the data
        described here.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>
          <strong>Your photos never leave your device.</strong> Pictures you add
          to a collage are read, edited and exported entirely on your phone. We
          have no server that receives them, and we cannot see them.
        </li>
        <li>
          <strong>There is no account.</strong> No sign-up, no login, no name,
          no email address, no phone number.
        </li>
        <li>
          <strong>No ads and no analytics or tracking SDKs.</strong> The app
          does not use the Android advertising ID and does not profile you.
        </li>
      </ul>

      <h2>What the app processes</h2>

      <h3>Photos and images you choose</h3>
      <p>
        You pick images through the Android system photo picker, which hands the
        app only the files you selected. Editing, layout and export all happen
        on the device. Finished collages are saved to your gallery or passed to
        the app you choose in the share sheet. None of this is uploaded to us.
      </p>

      <h3>Templates and artwork the app downloads</h3>
      <p>
        The app fetches its template, frame and sticker catalog from our server
        over HTTPS. These are ordinary web requests, so our hosting provider
        records the usual server log data — IP address, timestamp, requested
        path, user agent — which is used to operate and secure the service and
        is not linked to any identity. Downloaded catalog data is cached on your
        device so the app works offline.
      </p>

      <h3>Purchases (Layer Pro)</h3>
      <p>
        Subscriptions are sold and charged by Google Play. We never see your
        card, billing address or Google account. To know whether your
        subscription is active, the app uses{" "}
        <a href="https://www.revenuecat.com/privacy/" rel="noopener noreferrer">
          RevenueCat
        </a>{" "}
        as its subscription infrastructure. RevenueCat receives a randomly
        generated anonymous user ID, the Google Play purchase receipt and basic
        device and country information. That anonymous ID is what unlocks Pro
        features; it is not tied to your name or email.
      </p>

      <h3>Fonts</h3>
      <p>
        Text styles use typefaces downloaded at runtime from Google Fonts. As
        with any web request, Google receives your IP address when a font is
        fetched. See the{" "}
        <a
          href="https://policies.google.com/privacy"
          rel="noopener noreferrer"
        >
          Google Privacy Policy
        </a>
        .
      </p>

      <h2>Data stored on your device</h2>
      <p>
        Your projects, exported images and the cached catalog are stored in the
        app&rsquo;s own storage on your phone. Uninstalling the app deletes all
        of it. You can also clear it at any time from Android&rsquo;s Settings →
        Apps → {LEGAL.appName} → Storage.
      </p>

      <h2>Who we share data with</h2>
      <p>
        We do not sell personal data and we do not share it for advertising. The
        only third parties involved are the service providers the app depends
        on:
      </p>
      <ul>
        <li>
          <strong>Google Play</strong> — billing, subscription management and
          app distribution.
        </li>
        <li>
          <strong>RevenueCat</strong> — subscription status, as described above.
        </li>
        <li>
          <strong>Vercel and Neon</strong> — hosting and database for the
          template catalog and its server logs.
        </li>
        <li>
          <strong>Google Fonts</strong> — font delivery.
        </li>
      </ul>
      <p>
        These providers may process data outside your country. We may also
        disclose information where required by law.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, data protection law (such as the LGPD in
        Brazil or the GDPR in the EU/UK) gives you the right to access, correct,
        delete or restrict the processing of your personal data, and to lodge a
        complaint with a supervisory authority.
      </p>
      <p>
        Because the app has no account, we hold nothing that identifies you
        except the anonymous purchase record described above. To exercise any
        right, or to request deletion of that record, write to{" "}
        <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a> — note
        that deleting the purchase record may end your access to Pro features,
        and that Google Play keeps its own transaction records independently.
        Deleting the app removes everything held on your device.
      </p>

      <h2>Children</h2>
      <p>
        The app is not directed to children under 13 (or the equivalent minimum
        age where you live), and we do not knowingly collect their personal
        data.
      </p>

      <h2>Security</h2>
      <p>
        All network traffic uses HTTPS. Since your photos and projects stay on
        your device, their security also depends on your device&rsquo;s own lock
        screen and encryption.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy; the effective date above always reflects the
        current version, and material changes will be announced in the app or on
        this page.
      </p>

      <h2>Contact</h2>
      <p>
        {LEGAL.publisher}
        {LEGAL.address ? `, ${LEGAL.address}` : ""} —{" "}
        <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>. This
        is the address for any privacy request, including access and deletion.
      </p>
    </LegalShell>
  );
}
