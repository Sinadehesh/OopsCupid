import Link from 'next/link';
import FooterQuickTests from '@/components/layout/FooterQuickTests';
import { shopUrl } from '@/lib/shop';
import { CookieSettingsButton } from '@/components/layout/CookieBanner';
import { priceOf } from "@/lib/pricing";

const linkClass = "text-[15px] font-semibold text-[#1A1033]/70 hover:text-[#FF4FA3] transition-colors";

export default function Footer() {
  return (
    // data-site-chrome: hidden inside OopsCupid Private, which has its own footer (app/globals.css).
    <footer data-site-chrome className="bg-[#FFE4F1] border-t-[2.5px] border-[#1A1033] pt-4 pb-8 md:pt-8 md:pb-12 text-[#1A1033]">
      {/* Every page ends on another test, so no page is a dead end (except the pages that sell). */}
      <FooterQuickTests />
      <div className="container mx-auto px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div>
            <h3 className="font-semibold text-[15px] text-[#1A1033] font-black mb-6">Christmas 🎄</h3>
            <ul className="space-y-4">
              <li><Link href="/gift-quiz" className={linkClass}>Make a Quiz as a Gift</Link></li>
              <li><Link href="/free-personalized-christmas-gift" className={linkClass}>Free Personalised Gifts</Link></li>
              <li><Link href="/christmas-messages-for-boyfriend" className={linkClass}>Messages for Your Boyfriend</Link></li>
              <li><Link href="/christmas-messages-for-girlfriend" className={linkClass}>Messages for Your Girlfriend</Link></li>
              <li><Link href="/christmas-letter-to-boyfriend" className={linkClass}>Letter to Your Boyfriend</Link></li>
              <li><Link href="/christmas-letter-to-girlfriend" className={linkClass}>Letter to Your Girlfriend</Link></li>
              <li><Link href="/free-christmas-gifts-for-boyfriend" className={linkClass}>Free Gifts for Him</Link></li>
              <li><Link href="/free-christmas-gifts-for-girlfriend" className={linkClass}>Free Gifts for Her</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[15px] text-[#1A1033] font-black mb-6">His Behavior</h3>
            <ul className="space-y-4">
              <li><Link href="/is-he-avoidant" className={linkClass}>Is He Avoidant? Quiz</Link></li>
              <li><Link href="/is-he-a-mamas-boy" className={linkClass}>Is He a Mama&apos;s Boy? Quiz</Link></li>
              <li><Link href="/is-my-boyfriend-stupid" className={linkClass}>Is My Boyfriend Dumb? Quiz</Link></li>
              <li><Link href="/is-he-cheating" className={linkClass}>Is He Cheating? Test</Link></li>
              <li><Link href="/is-he-manipulative" className={linkClass}>Is He Manipulative? Test</Link></li>
              <li><Link href="/is-he-gaslighting-me" className={linkClass}>Is He Gaslighting Me? Test</Link></li>
              <li><Link href="/partners-attachment-style" className={linkClass}>His Attachment Style Quiz</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[15px] text-[#1A1033] font-black mb-6">Your Patterns</h3>
            <ul className="space-y-4">
              <li><Link href="/hinge-prompts" className={linkClass}>Hinge Prompt Writer</Link></li>
              <li><Link href="/hinge-profile-roast" className={linkClass}>Hinge Profile Roast</Link></li>
              <li><Link href="/attachment-style-quiz" className={linkClass}>Attachment Style Quiz</Link></li>
              <li><Link href="/why-do-i-attract-toxic-people" className={linkClass}>Why Do I Attract Toxic People?</Link></li>
              <li><Link href="/why-do-i-sabotage-relationships" className={linkClass}>Why Do I Sabotage Relationships?</Link></li>
              <li><Link href="/is-my-friend-a-pick-me" className={linkClass}>Is My Friend a Pick-Me? Quiz</Link></li>
              <li><Link href="/toxic-friend-test" className={linkClass}>Toxic Friend Test</Link></li>
              <li><Link href="/guides" className={linkClass}>Guides · {priceOf("guide")}</Link></li>
              <li><a href={shopUrl("footer")} target="_blank" rel="noopener" className={linkClass}>Shop the merch ↗</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[15px] text-[#1A1033] font-black mb-6">Guides</h3>
            <ul className="space-y-4">
              <li><Link href="/relationship-red-flags" className={linkClass}>Relationship Red Flags</Link></li>
              <li><Link href="/signs/i-feel-crazy-around-him" className={linkClass}>Gaslighting Signs</Link></li>
              <li><Link href="/love-bombing-signs" className={linkClass}>Love Bombing Signs</Link></li>
              <li><Link href="/articles/manipulation-science" className={linkClass}>How Manipulation Works</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[15px] text-[#1A1033] font-black mb-6">Work With Us</h3>
            <ul className="space-y-4">
              <li><Link href="/quizzes" className={linkClass}>All Free Quizzes</Link></li>
              <li><Link href="/private" className={linkClass}>OopsCupid Private</Link></li>
              <li><Link href="/games" className={linkClass}>Relationship Games</Link></li>
              <li><Link href="/creators" className={linkClass}>Creators: earn 30%</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact Us</Link></li>
              <li><Link href="/privacy" className={linkClass}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={linkClass}>Terms of Use</Link></li>
              <li><CookieSettingsButton className={`${linkClass} text-left`} /></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[rgba(51,75,99,0.10)] flex flex-col justify-between items-center text-sm text-[#8A6D85] font-normal">
          <p>© 2026 OopsCupid: Free Relationship Quizzes & Red Flag Analysis for Women</p>
        </div>
      </div>
    </footer>
  );
}
