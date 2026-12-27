import "./catalog.css";
import { HomePage } from "@/app/home-page";
import { learningPaths, foundationPhases } from "@/lib/curriculum";
import packageJson from "../../package.json";

export const dynamic = "error";

export default function Home() {
  return <HomePage
    learningPathIds={learningPaths.map(path => path.id)}
    learningPathTitles={learningPaths.map(path => path.title)}
    phaseQuestions={foundationPhases.map(phase => phase.summary)}
    version={packageJson.version}
  />;
}
