import type { Metadata } from "next";
import { soloPins } from "@/lib/share/soloPins";
import { KIT, type Deck } from "@/lib/share/kit";
import { PLAYS } from "@/lib/share/plays";
import CopyButton from "@/components/share/CopyButton";
import SaveImagesButton from "@/components/share/SaveImagesButton";
import TodayPost from "@/components/share/TodayPost";
import IndexChecklist from "@/components/share/IndexChecklist";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { quizRegistry } from "@/lib/quizzes/registry";
import { SYMPTOM_PAGES } from "@/lib/seo/symptoms";
import { TYPE_QUIZZES } from "@/lib/quizzes/typeQuizzes";
import { LIVE_PROGRAMS } from "@/lib/programs/registry";
import { stickerStatic, display } from "@/lib/ui/sticker";

export const metadata: Metadata = {
  title: "Share kit | OopsCupid",
  robots: { index: false, follow: false },
};

/**
 * Pages with no Google impressions at all in the 28 days to 19 November
 * 2026 (Search Console), so most are probably not indexed yet. Pages that
 * already show in Google are left out, to save the daily quota. Most
 * valuable first: full tests with searches already waiting ("am i being
 * gaslit quiz" was landing on a game), then the silly quick quizzes, since
 * those get clicked, then tools, hubs, signs pages and workbooks.
 */
/*
 * The TikTok "his receipt" ad (public/kit/ads/oopscupid-tiktok-ad.mp4) is
 * off this list: it shows the old 30-second tap game for "Is my boyfriend
 * dumb?", and that page now runs the 2-minute quiz (docs/HANDOFF.md). It
 * comes back once it is re-cut against the new quiz.
 */
const ADS = [
  {
    name: "Instagram Reels: how well does he know you? 💘",
    file: "oopscupid-instagram-ad",
    caption: "send this to him and screenshot his score 👀 make yours free at oopscupid.com #howwelldoyouknowme #couplegoals #relationshipquiz #boyfriendtest",
  },
];

const DM_FIRST =
  "Hi {name}! I make OopsCupid, free relationship quizzes like \"Is he a pick-me boy?\" and \"Is my boyfriend dumb?\". I think your followers would love them. Want your own link? You'd get 30% of every sale it brings in, paid monthly, and the quizzes stay free for them. Details: oopscupid.com/creators";
const DM_NUDGE =
  "Hi again! In case this got buried: I'm happy to send you a quiz idea that fits your page, or set up your link straight away. oopscupid.com/creators";

const NOT_ON_GOOGLE = [
  "/hinge-prompts", "/hinge-profile-roast", "/hinge-prompts/two-truths-and-a-lie", "/hinge-prompts/typical-sunday", "/hinge-prompts/im-looking-for",
  "/gift-quiz", "/free-personalized-christmas-gift", "/christmas-messages-for-boyfriend", "/christmas-messages-for-girlfriend", "/christmas-letter-to-boyfriend", "/christmas-letter-to-girlfriend", "/free-christmas-gifts-for-boyfriend", "/free-christmas-gifts-for-girlfriend", "/how-well-do-you-know-me", "/how-well-does-your-boyfriend-know-you",
  "/is-he-gaslighting-me", "/am-i-being-love-bombed", "/is-he-manipulative", "/is-he-cheating", "/toxic-friend-test",
  "/am-i-avoidant", "/do-i-have-attachment-issues", "/quick-attachment-style-quiz", "/why-do-i-sabotage-relationships", "/is-my-girlfriend-dumb",
  "/am-i-delulu", "/is-he-a-player", "/is-he-breadcrumbing-me", "/am-i-too-clingy", "/anxious-avoidant-trap",
  "/is-my-relationship-controlling", "/am-i-mothering-my-boyfriend", "/is-my-friend-manipulative", "/am-i-the-mom-friend", "/is-my-friend-jealous-of-me",
  "/am-i-in-limerence", "/love-styles-quiz", "/is-my-friend-mad-at-me", "/am-i-codependent", "/am-i-being-ghosted",
  "/do-i-have-commitment-issues", "/after-date-survey", "/after-hangout-survey", "/red-flags-in-a-relationship", "/is-my-boyfriend-toxic",
  "/attraction-patterns", "/who-is-attracted-to-me", "/things-he-says", "/things-he-does", "/decode-his-text",
  "/waiting-for-his-reply", "/are-my-friends-bad-for-me", "/are-your-friends-using-you", "/friend-group-role", "/is-my-best-friend-toxic",
  "/love-bombing-signs", "/relationship-red-flags", "/understanding-attachment-styles", "/toxic-friendships", "/signs/he-says-im-too-sensitive",
  "/signs/he-says-it-never-happened", "/signs/i-always-end-up-apologizing", "/signs/he-gives-me-the-silent-treatment", "/signs/i-feel-crazy-around-him", "/signs/hes-been-working-late-every-night",
  "/signs/i-push-people-away", "/signs/my-friend-gets-weird-when-good-things-happen", "/signs/i-overthink-every-text", "/workbook/trust-your-own-mind", "/workbook/earned-security",
  "/workbook/letting-people-in", "/workbook/friendships-that-give-back", "/workbook/loving-someone-who-pulls-away", "/red-flag-or-green-flag", "/heart-wars",
  "/daily", "/him", "/friends", "/signs", "/workbook", "/articles", "/guides", "/articles/manipulation-science", "/articles/is-my-friend-toxic",
];
const LABELS: Record<string, string> = {
  "/hinge-prompts": "Hinge prompt writer (new)",
  "/hinge-profile-roast": "Hinge profile roast (new)",
  "/hinge-prompts/two-truths-and-a-lie": "Hinge: two truths and a lie examples (new)",
  "/hinge-prompts/typical-sunday": "Hinge: typical Sunday examples (new)",
  "/hinge-prompts/im-looking-for": "Hinge: I'm looking for examples (new)",
  "/red-flags-in-a-relationship": "Red flags in a relationship: the checklist",
  "/after-date-survey": "After-date survey",
  "/after-hangout-survey": "After-hangout survey",
  "/gift-quiz": "Make a quiz as a gift (Christmas)",
  "/how-well-do-you-know-me": "How well do you know me? (new)",
  "/how-well-does-your-boyfriend-know-you": "How well does he know you? (new)",
  "/red-flag-or-green-flag": "Red flag or green flag? (game)",
  "/heart-wars": "Heart Wars (game)",
  "/daily": "Daily quiz",
  "/him": "Hub: about him",
  "/friends": "Hub: friendships",
  "/signs": "Hub: signs",
  "/workbook": "Workbooks",
  "/articles": "Articles",
  "/guides": "Guides",
};
function indexPages() {
  const label = (path: string) =>
    LABELS[path] ??
    TICK_TESTS.find((t) => `/${t.slug}` === path)?.question ??
    TYPE_QUIZZES.find((x) => `/${x.slug}` === path)?.title ??
    SYMPTOM_PAGES.find((x) => `/signs/${x.slug}` === path)?.phrase ??
    LIVE_PROGRAMS.map((p) => (`/workbook/${p.slug}` === path ? `Workbook: ${p.title}` : null)).find(Boolean) ??
    quizRegistry.find((q) => q.slug === path)?.title ??
    path;
  return [...new Set(NOT_ON_GOOGLE)].map((path) => ({ path, label: label(path) }));
}

/**
 * The posting kit: today's post picked automatically, with every step
 * spelled out for someone who has never posted, then every quiz's
 * slideshow, pin and caption. Not linked from the site and kept out of
 * search.
 */
/** One slideshow with everything needed to post it; quizzes also get their pin. */
function DeckCard({ k, pin = false }: { k: Deck; pin?: boolean }) {
  const slides = k.slides.map((_, n) => `/slides/${k.slug}/${n + 1}.png`);
  return (
    <section className={`rounded-[24px] p-4 ${stickerStatic}`} style={{ backgroundColor: k.bg }}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-xl leading-tight" style={display}>{k.emoji} {k.title}</h3>
        <a href={k.url} className="text-[12px] font-black underline shrink-0">open page</a>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:none]">
        {slides.map((u, n) => (
          <a key={u} href={u} target="_blank" rel="noopener" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`Slide ${n + 1}`} loading="lazy" width={90} height={160} className="w-[90px] h-[160px] rounded-xl border-2 border-[#1A1033] bg-white object-cover" />
          </a>
        ))}
        {pin ? (
          <a href={`/pins/${k.slug}.png`} target="_blank" rel="noopener" className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/pins/${k.slug}.png`} alt="Pinterest pin" loading="lazy" width={107} height={160} className="w-[107px] h-[160px] rounded-xl border-2 border-[#1A1033] bg-white object-cover" />
          </a>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2 mt-2">
        <SaveImagesButton urls={slides} name={k.slug} label="Save slides" />
        {pin ? <SaveImagesButton urls={[`/pins/${k.slug}.png`]} name={`${k.slug}-pin`} label="Save pin" className="!bg-white !text-[#1A1033]" /> : null}
        <SaveImagesButton urls={slides.map((u) => `${u}?size=feed`)} name={`${k.slug}-ig`} label="Save for Instagram" className="!bg-white !text-[#1A1033]" />
      </div>

      <div className="mt-3 rounded-2xl bg-white/80 p-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="text-[11px] font-black uppercase tracking-wider opacity-60">Caption</p>
          <CopyButton text={k.tiktok} />
        </div>
        <p className="text-[14px] font-semibold leading-snug break-words">{k.tiktok}</p>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl bg-white/80 p-3">
        <p className="text-[13px] font-semibold break-all">{k.url}</p>
        <CopyButton text={k.url} label="Copy link" />
      </div>
    </section>
  );
}

const todayEntry = (k: Deck) => ({ slug: k.slug, title: k.title, emoji: k.emoji, bg: k.bg, slides: k.slides.length, caption: k.tiktok });

export default function KitPage() {

  return (
    <main className="min-h-screen bg-[#FFF4FA] overflow-x-hidden">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 text-[#1A1033]">
        <h1 className="text-[40px] md:text-5xl leading-[1] mb-3" style={display}>Share kit 📣</h1>
        <p className="text-[16px] font-bold text-[#1A1033]/70 mb-6">
          Two posts a day, about five minutes. Open this page on your phone and follow the steps.
        </p>

        <section id="solo-pins" className={`scroll-mt-24 rounded-[22px] bg-white p-5 mb-6 ${stickerStatic}`}>
          <h2 className="text-2xl" style={display}>Pinterest · Five days of quizzes</h2>
          <p className="my-3 text-sm font-bold">Ten fresh pins, two a day starting tomorrow. Each opens a free quiz with a product you can buy straight away. Upload once to the Relationship Quizzes board.</p>
          <a href="/kit/pinterest.csv?only=solo" className="inline-flex min-h-12 items-center rounded-full bg-[#BF1469] px-5 font-black text-white">Download 10 pins as CSV</a>
          <details className="mt-4">
            <summary className="cursor-pointer font-bold">Preview pins and copy tracked links</summary>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {soloPins.map(pin => (
                <div key={pin.slug}>
                  <a href={`/pins/${pin.slug}.png`} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt={pin.title} width={1000} height={1500} loading="lazy" src={`/pins/${pin.slug}.png`} className="mb-2 rounded-xl border-2 border-[#1A1033]" />
                  </a>
                  <div className="flex flex-wrap gap-1">
                    <CopyButton text={pin.link} label="Copy link" />
                    <CopyButton text={pin.pinDescription} label="Copy caption" />
                  </div>
                </div>
              ))}
            </div>
          </details>
        </section>

        <TodayPost plays={PLAYS.map(todayEntry)} quizzes={KIT.map(todayEntry)} />

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>🎬 Ready-made video ad: Instagram</summary>
          <p className="mt-3 text-[15px] font-semibold leading-snug">
            15 seconds, phone-sized, with sound effects and no music. Add a trending song in the app, at low volume so the
            effects still come through.
          </p>
          <p className="mt-2 text-[14px] font-bold text-[#1A1033]/70 leading-snug">
            The TikTok &quot;his receipt&quot; ad is off the list for now: it shows the old 30-second version of &quot;Is my
            boyfriend dumb?&quot;, which is now a 2-minute quiz. Don&apos;t post it or run it as an ad until it&apos;s re-cut.
          </p>
          {ADS.map((ad) => (
            <div key={ad.file} className="mt-4 rounded-2xl bg-[#FFF4FA] p-3">
              <p className="text-[15px] font-black mb-2">{ad.name}</p>
              <video src={`/kit/ads/${ad.file}.mp4`} poster={`/kit/ads/${ad.file}.jpg`} controls playsInline preload="none" className="w-[220px] rounded-xl border-2 border-[#1A1033] mb-2" />
              <div className="flex flex-wrap gap-2 mb-2">
                <a href={`/kit/ads/${ad.file}.mp4`} download className="inline-flex rounded-full bg-[#FF4FA3] text-white px-4 py-2 text-[14px] font-black">⬇️ Save the video</a>
              </div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-[11px] font-black uppercase tracking-wider opacity-60">Caption</p>
                <CopyButton text={ad.caption} />
              </div>
              <p className="text-[14px] font-semibold leading-snug break-words">{ad.caption}</p>
            </div>
          ))}
        </details>

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>🔎 Google: get your missing pages found (2 minutes a day)</summary>
          <p className="mt-3 text-[14px] font-semibold text-[#1A1033]/70">
            These pages got no Google views at all in the last 28 days (checked 19 November), most valuable first. Pages already on Google are left out, so no request is wasted.
          </p>
          <IndexChecklist pages={indexPages()} />
        </details>

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>🤝 Creators: get other people to post for you</summary>
          <p className="mt-3 text-[15px] font-semibold leading-snug">
            Creators get their own link and 30% of every sale it brings in. Their page with the offer:{" "}
            <a href="/creators" className="underline font-black">oopscupid.com/creators</a>.
          </p>

          <p className="mt-4 text-[13px] font-black uppercase tracking-wider text-[#1A1033]/60">Once: your password for the sales page</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-[15px] font-semibold leading-snug">
            <li>On vercel.com open <b>oops-cupid</b>, then <b>Settings</b>, then <b>Environment Variables</b>.</li>
            <li>Name: <b>CREATOR_STATS_KEY</b>. Value: a long password only you know. Save.</li>
            <li>Open <b>Deployments</b>, tap <b>⋯</b> on the top one, then <b>Redeploy</b>.</li>
            <li>Your sales page is now <b>oopscupid.com/creators/stats?key=</b> followed by that password. Bookmark it.</li>
          </ol>

          <p className="mt-4 text-[13px] font-black uppercase tracking-wider text-[#1A1033]/60">Every week: message 10 creators</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-[15px] font-semibold leading-snug">
            <li>On TikTok or Instagram, search <b>situationship</b>, <b>pick me girl</b>, <b>attachment style</b>, <b>red flags</b> or <b>boyfriend test</b>.</li>
            <li>Pick accounts with about 5,000 to 100,000 followers whose recent posts get comments. Comments matter more than followers.</li>
            <li>Send this, with their name in it:</li>
          </ol>
          <div className="mt-2 rounded-2xl bg-[#FFF4FA] p-3">
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-[11px] font-black uppercase tracking-wider opacity-60">First message</p>
              <CopyButton text={DM_FIRST} />
            </div>
            <p className="text-[14px] font-semibold leading-snug">{DM_FIRST}</p>
          </div>
          <div className="mt-2 rounded-2xl bg-[#FFF4FA] p-3">
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-[11px] font-black uppercase tracking-wider opacity-60">If no reply after 4 days</p>
              <CopyButton text={DM_NUDGE} />
            </div>
            <p className="text-[14px] font-semibold leading-snug">{DM_NUDGE}</p>
          </div>

          <p className="mt-4 text-[13px] font-black uppercase tracking-wider text-[#1A1033]/60">When someone says yes, or applies on /creators</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1.5 text-[15px] font-semibold leading-snug">
            <li>Open your sales page. Applications are listed at the bottom.</li>
            <li>Type their name under <b>Make a creator&apos;s links</b> and tap <b>Make</b>.</li>
            <li>Send them both: their link, and their private sales page.</li>
            <li>After the 7th of each month, pay each creator the <b>Commission</b> shown for last month, by PayPal or bank transfer.</li>
          </ol>
        </details>

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>🎵 First time on TikTok? Set up once (5 minutes)</summary>
          <ol className="list-decimal pl-5 mt-3 space-y-2 text-[15px] font-semibold leading-snug">
            <li>Download TikTok from the App Store or Google Play and sign up with your email.</li>
            <li>Tap <b>Profile</b> (bottom right), then <b>Edit profile</b>.</li>
            <li>Name: <b>OopsCupid</b>. Username: something like <b>oopscupid</b> or <b>oopscupid.quiz</b>.</li>
            <li>
              Bio: <b>Free relationship quizzes 💘 oopscupid.com</b>
              <span className="ml-2 inline-block align-middle"><CopyButton text="Free relationship quizzes 💘 oopscupid.com" /></span>
            </li>
            <li>
              Keep a normal (personal) account: it can use every song, which helps posts travel. In Italy and some other
              countries a Business account needs a registered business, so personal is the way to go.
            </li>
            <li>
              At <b>1,000 followers</b>, go to <b>Edit profile</b>, tap <b>Website</b> and paste:{" "}
              <b>oopscupid.com/?utm_source=tiktok</b>
              <span className="ml-2 inline-block align-middle"><CopyButton text="https://www.oopscupid.com/?utm_source=tiktok" /></span>
            </li>
            <li>
              Until then, every slideshow ends on a short address people can type, like oopscupid.com/bf, so post from day one.
            </li>
          </ol>
        </details>

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>📌 Pinterest: all pins in one go (once, 10 minutes, on a laptop)</summary>
          <ol className="list-decimal pl-5 mt-3 space-y-2 text-[15px] font-semibold leading-snug">
            <li>On a computer, go to <b>business.pinterest.com</b> and make a free business account.</li>
            <li>Click your profile picture, then the <b>+</b>, then <b>Board</b>. Name it exactly <b>Relationship Quizzes</b> and click Create.</li>
            <li>Download the pins file with the button below.</li>
            <li>Click <b>Create</b> at the top, then <b>Create Pin</b>, then <b>Bulk create Pins</b> (or &quot;Upload .csv&quot;), and choose the file.</li>
            <li>That&apos;s it. They post three a day for two weeks, each linking straight to its quiz.</li>
          </ol>
          <a href="/kit/pinterest.csv" className="mt-3 inline-flex rounded-full bg-[#FF4FA3] text-white px-4 py-2 text-[14px] font-black">
            ⬇️ Download the pins file ({KIT.length} pins)
          </a>
          <p className="mt-3 text-[13px] font-bold text-[#1A1033]/60">
            No computer? In the Pinterest app tap <b>+</b>, then <b>Pin</b>, pick a pin image you saved from below, paste the quiz link, and publish. One a day.
          </p>
        </details>

        <details className={`rounded-[22px] bg-white p-5 mb-4 ${stickerStatic}`}>
          <summary className="text-lg cursor-pointer" style={display}>📅 Post a month in one sitting (free, on a laptop)</summary>
          <ol className="list-decimal pl-5 mt-3 space-y-2 text-[15px] font-semibold leading-snug">
            <li><b>Instagram:</b> go to business.facebook.com (Meta Business Suite, free) and connect your Instagram. Click <b>Create post</b>, add one quiz&apos;s Instagram-size slides, paste the caption, turn on <b>Schedule</b> and pick a day. Repeat for each quiz: one a day, weeks ahead.</li>
            <li><b>Pinterest:</b> upload the pins file above once. It schedules every pin for you.</li>
            <li><b>TikTok:</b> post the photo slideshows from your phone (2 minutes each), because TikTok&apos;s own scheduler is made for videos. Free scheduling apps such as Metricool say they can auto-post TikTok photo posts; check their current free limits when you sign up.</li>
          </ol>
        </details>

        <h2 className="text-2xl mt-10 mb-2" style={display}>Play-along posts</h2>
        <p className="text-[15px] font-semibold text-[#1A1033]/70 mb-4">
          Tests people run on their boyfriend or with friends, then comment the score: red or green flag calls, &quot;ask him these&quot; and bingo cards. Today&apos;s two posts above already rotate through these.
        </p>
        <div className="space-y-6">
          {PLAYS.map((k) => (
            <DeckCard key={k.slug} k={k} />
          ))}
        </div>

        <h2 className="text-2xl mt-10 mb-4" style={display}>All quizzes</h2>
        <div className="space-y-6">
          {KIT.map((k) => (
            <DeckCard key={k.slug} k={k} pin />
          ))}
        </div>
      </div>
    </main>
  );
}
