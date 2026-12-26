import { Metadata } from "next";
import { NotFoundClient } from "@/components/ui/NotFoundClient";

export const metadata: Metadata = {
  title: {
    absolute: "404 — Page Not Found | Mohammed Rayyan M",
  },
  description: "The requested route could not be resolved on Mohammed Rayyan M's portfolio.",
  // Next.js automatically emits <meta name="robots" content="noindex"> for the
  // _not-found segment — an explicit robots entry here would double-tag it.
};

export default function NotFound() {
  return <NotFoundClient />;
}
