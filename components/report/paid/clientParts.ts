/**
 * Every browser component that the server-rendered paid reports use
 * (lib/report/paidBodies.tsx). A report sent back from a server action can
 * only include browser components the page has registered, so each page
 * that shows one imports this file.
 */
import "./Assembling";
import "./Accordion";
import "./DayChecklist";
import "./PrintButton";
import "./ShareButton";
import "@/app/why-do-i-sabotage-relationships/_components/SabotageClient";
import "@/components/report/charts/RiskGauge";
import "@/components/report/charts/SubscaleRadar";
import "@/components/report/charts/SignalFrequency";
import "@/components/report/premium/YourAnswersSection";
import "@/components/report/premium/YourAnswers";
import "@/components/report/premium/ScriptsAndPlan";
import "@/components/offers/CheckoutButton";
import "@/components/program/PassButton";
import "@/components/ui/SharePrintButtons";
