import type { Metadata } from "next";
import { NicoPage } from "@/components/nico/NicoPage";

export const metadata: Metadata = {
  title: { absolute: "Document Automation for Invoices, Bills and Files | NICO" },
  description:
    "NICO reads invoices, bills and files, checks them against your rules and posts them to Tally, Zoho Books or your ERP. Your team only steps in when something needs a call.",
};

export default function NicoRoute() {
  return <NicoPage />;
}
