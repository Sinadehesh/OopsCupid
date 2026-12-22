export const metadata = {
  alternates: { canonical: "https://www.oopscupid.com/privacy" },
  title: "Privacy Policy: OopsCupid",
  description: "Learn how OopsCupid collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4 text-foreground">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-10">Last updated: December 22, 2026</p>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to <strong>OopsCupid</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We operate the website{" "}
            <a href="https://www.oopscupid.com">oopscupid.com</a> (the &ldquo;Service&rdquo;), a psychology-based platform
            offering relationship and self-awareness tools, quizzes, and assessments.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use
            our Service. Please read it carefully. By using the Service, you agree to the practices described here.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <h3>2.1 Information You Provide</h3>
          <ul>
            <li><strong>Account information:</strong> When you sign in with Google, we receive your name, email address, and profile photo from Google.</li>
            <li><strong>Quiz and assessment responses:</strong> Answers you submit through our tools and quizzes.</li>
            <li><strong>Content you upload:</strong> For features like chat analysis, any text you paste or upload voluntarily.</li>
            <li>
              <strong>Your email address, if you give it after a quiz:</strong> we email you your result and store your
              address with the name of the quiz. We don&apos;t store your answers with it. Giving it also adds you to our list
              for new quizzes and the occasional offer, as the form says under the button; in the UK and EU you join the list
              only if you tick its box. List emails come at most once a week, and every one has an unsubscribe link that works
              with one tap. The first two are about the quiz you took: what you can do next with your result, then a new quiz that
              fits it. We note the date each one went, so none comes twice. Emails are sent through Resend (Resend, Inc., USA), which processes your address only to deliver
              them.
            </li>
          </ul>
          <h3>2.2 Information Collected Automatically</h3>
          <ul>
            <li><strong>Usage data:</strong> Pages visited, time spent, features used, and click patterns.</li>
            <li><strong>Device and browser data:</strong> Browser type, operating system, IP address, and referring URLs.</li>
            <li><strong>Cookies and similar technologies:</strong> We use cookies to maintain sessions and improve your experience. See Section 7 for details.</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, operate, and maintain the Service</li>
            <li>Personalize your experience and remember your preferences</li>
            <li>Save and display your quiz results within your account</li>
            <li>Improve and develop new features based on usage patterns</li>
            <li>Send you important notices (e.g., changes to this policy)</li>
            <li>Ensure the security and integrity of the Service</li>
            <li>Comply with applicable laws and regulations</li>
          </ul>
          <p>We do <strong>not</strong> sell your personal information to third parties.</p>
        </section>

        <section>
          <h2>4. Google Sign-In</h2>
          <p>
            We use Google OAuth 2.0 to allow you to sign in with your Google account. When you do so, Google shares
            your basic profile information (name, email, profile picture) with us. We use this only to create and
            manage your account.
          </p>
          <p>
            OopsCupid&apos;s use of information received from Google APIs adheres to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
        </section>

        <section>
          <h2>5. Sharing Your Information</h2>
          <p>We may share your information only in the following limited circumstances:</p>
          <ul>
            <li><strong>Service providers:</strong> Trusted third-party vendors who help us operate the Service (e.g., hosting, analytics), under strict confidentiality agreements.</li>
            <li>
              <strong>AI services:</strong> some paid reads, reports and workbook reviews are written with the help of an AI
              service. It is sent only the answers or entries needed to write yours, never your email address or payment
              details.
            </li>
            <li>
              <strong>Links you send:</strong> a 2-player quiz link carries your answers (and your first name, if you sign it) so
              the two of you can compare. Whoever has the link can see them, and if one of you buys Compare &amp; Roast, Stripe
              gets the link too, so it can bring you back to your result.
            </li>
            <li><strong>Legal obligations:</strong> When required by law or in response to valid legal processes.</li>
            <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets, your data may be transferred with prior notice to you.</li>
            <li><strong>With your consent:</strong> For any other purpose with your explicit consent.</li>
          </ul>
        </section>

        <section>
          <h2>6. Data Retention</h2>
          <p>
            We retain your personal information for as long as your account is active or as needed to provide the
            Service. You may delete your account at any time by contacting us at{" "}
            <a href="mailto:hello@oopscupid.com">hello@oopscupid.com</a>, and we will delete your data within
            30 days, except where retention is required by law.
          </p>
          <p>
            <strong>Quiz answers are held for up to 48 hours.</strong> The individual answers you give
            in an assessment, and the profile computed from them, are erased from our servers by an
            automated job that runs daily, within 48 hours of submission. After that we retain only your email
            address, which quiz you took, and the date, not your answers.
          </p>
          <p>
            Your <em>results</em> are also stored in your own browser so you can reopen a report you
            have paid for, and clearing your browser data removes them. When you open a full report,
            and on some result pages, your browser sends that saved result to our server so the page
            can be built there. It is used for that one page and not stored or kept in our logs. If
            you have purchased a report, an access token is stored in a cookie for a year so what you
            bought stays available to you.
          </p>
        </section>

        <section id="cookies">
          <h2>7. Cookies</h2>
          <p>
            We use essential cookies to keep you signed in and to keep anything you have bought available to you.
            The site needs these to work, so they don&apos;t ask for permission.
          </p>
          <p>
            We also use Google Analytics, through Google Tag Manager, to count visits and see which quizzes people
            use. It sets its own cookies (their names start with _ga).
          </p>
          <ul>
            <li>
              <strong>In Europe</strong> (the EU, the UK and nearby countries, which we tell from your device&apos;s time
              zone), it only runs if you tap &quot;Yes, that&apos;s fine&quot; in the cookie banner. If you tap &quot;No
              thanks&quot;, no Google code is loaded at all.
            </li>
            <li>
              <strong>Everywhere else</strong>, including the US, it runs unless you switch it off. If your browser sends
              a Global Privacy Control signal, we treat that as switching it off.
            </li>
          </ul>
          <p>
            If you arrive through a creator&apos;s link (an address ending in <code>?via=</code> and their name), we remember
            which creator sent you for 30 days, on your device only, and add their name to any order you place so they
            can be paid a commission. In Europe this only happens once you&apos;ve said yes in the cookie banner.
          </p>
          <p>
            To show your progress (&quot;4 of 72 done&quot;) and suggest a quiz you haven&apos;t taken, your device keeps a list of
            the quizzes you&apos;ve finished. It stays on your device and never reaches us.
          </p>
          <p>
            Google Analytics never runs on private survey or quiz links that carry names or answers, and your individual answers
            are never sent to it. We don&apos;t use advertising cookies. You can change your choice at any time with{" "}
            <strong>Cookie settings</strong> at the bottom of every page.
          </p>
        </section>

        <section>
          <h2>8. Your Rights</h2>
          <p>Depending on your location, you may have the following rights:</p>
          <ul>
            <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
            <li><strong>Correction:</strong> Request correction of inaccurate data.</li>
            <li><strong>Deletion:</strong> Request deletion of your personal data.</li>
            <li><strong>Portability:</strong> Request your data in a machine-readable format.</li>
            <li><strong>Objection:</strong> Object to certain types of processing.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:hello@oopscupid.com">hello@oopscupid.com</a>.
          </p>
        </section>

        <section>
          <h2>9. Children&apos;s Privacy</h2>
          <p>
            The Service is not directed to children under 13. We do not knowingly collect personal information
            from children under 13. If you believe we have inadvertently collected such information, please contact
            us immediately and we will delete it.
          </p>
        </section>

        <section>
          <h2>10. Security</h2>
          <p>
            We implement industry-standard technical and organizational measures to protect your information
            against unauthorized access, loss, or destruction. However, no method of transmission over the internet
            is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2>11. Third-Party Links</h2>
          <p>
            The Service may contain links to third-party websites. We are not responsible for the privacy practices
            of those sites and encourage you to review their privacy policies.
          </p>
        </section>

        <section>
          <h2>12. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of significant changes by
            posting the new policy on this page with an updated date and, where appropriate, via email.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us:</p>
          <ul>
            <li>Email: <a href="mailto:hello@oopscupid.com">hello@oopscupid.com</a></li>
            <li>Website: <a href="https://www.oopscupid.com">oopscupid.com</a></li>
          </ul>
        </section>

      </div>
    </div>
  );
}
