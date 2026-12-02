import PaidReportShell from "@/components/report/paid/PaidReportShell";
import "@/components/report/paid/clientParts";

/**
 * The paid report. Its writing is rendered on the server, after the
 * access cookie is checked (app/actions/paidReport.tsx), so nothing of it
 * is in this page's code.
 */
export default function ToxicAttractionPremiumPage() {
  return <PaidReportShell kind="toxicAttraction" />;
}
