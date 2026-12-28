import GuineaLandingPage from "./GuineaLandingPage";
import { guineaMetadata } from "./content";

export const dynamic = "force-static";
export const metadata = guineaMetadata("fr");

export default function Page() {
  return <GuineaLandingPage locale="fr" />;
}
