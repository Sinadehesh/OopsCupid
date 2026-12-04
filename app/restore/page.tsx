import type { Metadata } from "next";
import RestoreForm from "./_components/RestoreForm";

export const metadata: Metadata = {
  title: "Restore your purchase | OopsCupid",
  description: "Paid on another phone or browser? Get your report or programme back with the email you paid with.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/restore" },
};

export default function RestorePage() {
  return (
    <main className="min-h-[75vh] bg-[#F7F4ED] px-4 py-14 md:py-20">
      <RestoreForm />
    </main>
  );
}
