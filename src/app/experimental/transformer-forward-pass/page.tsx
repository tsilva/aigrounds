import type { Metadata } from "next";
import { transformerForwardPass as lesson } from "@/lib/experimental-lessons";
import { TransformerForwardPass } from "./TransformerForwardPass";

export const dynamic = "error";

const title = `${lesson.title} | AI Grounds`;
const canonical = `/experimental/${lesson.slug}`;

export const metadata: Metadata = {
  title,
  description: lesson.summary,
  alternates: { canonical },
  openGraph: { title, description: lesson.summary, url: canonical },
  twitter: { title, description: lesson.summary },
};

export default function ExperimentalTransformerPage() {
  return <TransformerForwardPass />;
}
