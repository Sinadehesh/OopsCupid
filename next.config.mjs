/** @type {import('next').NextConfig} */

// GITHUB_PAGES=true is set by the deploy workflow: Pages can only serve
// static files, so CI builds use a full static export (scripts/
// prepare-pages-build.mjs strips the server-only code first). Local dev
// and server hosts (e.g. Vercel) keep API routes and server actions.
const isPagesBuild = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  // Expose availability only. The deck itself stays on the server.
  env: { NEXT_PUBLIC_DECK_ENABLED: process.env.REPLY_DECK_V1 ? "1" : "0" },
  typescript: {
    ignoreBuildErrors: true,
  },

  /**
   * Put the site's CSS (about 29 KB, 6 KB gzipped) in the HTML instead of
   * separate <link> files. An SEO audit (Dec 15) flagged the two stylesheets as
   * render-blocking: on a first visit on a phone the browser had to fetch them
   * before drawing anything. Inlined, the first paint needs only the HTML.
   */
  experimental: {
    inlineCss: true,
  },

  /**
   * The pin, slide and story images read their fonts from disk
   * (lib/share/art.tsx), so ship the font files with those routes.
   */
  outputFileTracingIncludes: {
    "/pins/*": ["./public/fonts/*.woff"],
    "/slides/**": ["./public/fonts/*.woff"],
    "/api/story": ["./public/fonts/*.woff"],
  },

  /**
   * Dead URLs Google is still crawling. Search Console reported these as
   * 404s, which wastes crawl budget on a site that has very little to
   * spare — every wasted fetch is one not spent on a page that matters.
   *
   * Static export has no redirect support, so these are skipped there;
   * the Pages build is a companion, not the canonical host.
   */
  ...(isPagesBuild
    ? {}
    : {
        async redirects() {
          return [
            // Old nested quiz path; the quizzes live at the root.
            { source: "/quizzes/toxic-friend-test", destination: "/toxic-friend-test", permanent: true },
            { source: "/quizzes/:slug", destination: "/:slug", permanent: true },
            // The text-analysis tool was removed when the site became
            // quizzes-only. It had inbound links, so send them somewhere real.
            { source: "/tools/chat-analyzer", destination: "/quizzes", permanent: true },
            { source: "/tools/:path*", destination: "/quizzes", permanent: true },
            // Placeholder articles should not compete with the useful pages
            // that already cover the same intent.
            { source: "/gaslighting-signs", destination: "/signs/i-feel-crazy-around-him", permanent: true },
            { source: "/signs-of-a-toxic-friend", destination: "/articles/is-my-friend-toxic", permanent: true },
            { source: "/trauma-bonding-signs", destination: "/articles/manipulation-science", permanent: true },
            { source: "/why-do-i-attract-toxic-people-article", destination: "/why-do-i-attract-toxic-people", permanent: true },
            // An early slug for this signs page. Google still shows it, and it
            // was the one "Not found" in Search Console.
            { source: "/signs/he-distants-says-nothings-wrong", destination: "/signs/he-feels-distant-but-says-nothing-is-wrong", permanent: true },
            // The original anxious-attachment workbook: forty-eight hand-built
            // pages, replaced by the Earned Security programme. Its sessions
            // do not map one to one (six weeks of seven days became four of
            // five), so every old URL lands on the programme overview rather
            // than on a guessed session.
            { source: "/workbook/anxious-attachment", destination: "/workbook/earned-security", permanent: true },
            { source: "/workbook/anxious-attachment/:path*", destination: "/workbook/earned-security", permanent: true },
            // Short addresses printed on the TikTok and Instagram slideshows
            // (lib/share/plays.ts), easy to type from a phone. Temporary, so
            // they can point elsewhere later; tagged so analytics can tell
            // these visits came from a slideshow.
            { source: "/flags", destination: "/red-flag-or-green-flag?utm_source=slides&utm_medium=social", permanent: false },
            // The free "Why not him?" check, short enough to type from a story film (Dec 30, 2026).
            { source: "/why-not-him", destination: "/private/reading-him-check?utm_source=slides&utm_medium=social", permanent: false },
            // Coaching was retired (Dec 2026); its page had inbound links.
            { source: "/coaching", destination: "/workbook", permanent: true },
            { source: "/bf", destination: "/how-well-does-your-boyfriend-know-you?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/bestie", destination: "/how-well-do-you-know-me?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/gift", destination: "/gift-quiz?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/xmas", destination: "/free-personalized-christmas-gift?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/bf-xmas", destination: "/christmas-messages-for-boyfriend?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/gf-xmas", destination: "/christmas-messages-for-girlfriend?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/bf-letter", destination: "/christmas-letter-to-boyfriend?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/gf-letter", destination: "/christmas-letter-to-girlfriend?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/bf-gifts", destination: "/free-christmas-gifts-for-boyfriend?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/gf-gifts", destination: "/free-christmas-gifts-for-girlfriend?utm_source=slides&utm_medium=social", permanent: false },
            // Short addresses printed on the "test your man" reels (lib/share/testDecks.ts).
            { source: "/avoidant", destination: "/is-he-avoidant?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/attachment", destination: "/attachment-style-quiz?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/cheating", destination: "/is-he-cheating?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/manipulative", destination: "/is-he-manipulative?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/prompts", destination: "/hinge-prompts?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/roast", destination: "/hinge-profile-roast?utm_source=slides&utm_medium=social", permanent: false },
            { source: "/2truths", destination: "/hinge-prompts/two-truths-and-a-lie?utm_source=slides&utm_medium=social", permanent: false },
          ];
        },

        /**
         * Keep paid pages out of the index.
         *
         * Every premium report and every gated workbook day renders its
         * content in the browser after an entitlement check, so what a
         * crawler receives is the header and footer around a loading
         * spinner: the same ~490 words, fifty-five times. That is what
         * Search Console files under "crawled, currently not indexed", and
         * near-identical thin pages at that scale are a site-wide quality
         * signal that drags down the pages meant to rank.
         *
         * `follow` stays on so links out of these pages still count. Done
         * as a header rather than per-page metadata because the pages are
         * client components, and because a pattern here covers every paid
         * page added later without anyone having to remember.
         */
        async headers() {
          const noindex = [{ key: "X-Robots-Tag", value: "noindex, follow" }];
          return [
            { source: "/:quiz/premium", headers: noindex },
            { source: "/workbook/:book/week-:n(2|3|4|5|6)", headers: noindex },
            { source: "/workbook/:book/week-:n(2|3|4|5|6)/:day", headers: noindex },
            { source: "/unlocked", headers: noindex },
          ];
        },
      }),
  ...(isPagesBuild
    ? {
        output: "export",
        images: { unoptimized: true },
        // directory-style URLs so static hosts and the Capacitor WebView
        // resolve /quiz-name/ to /quiz-name/index.html
        trailingSlash: true,
      }
    : {}),
};
export default nextConfig;
