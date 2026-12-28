import GuineaLandingPage from "../GuineaLandingPage";
import { guineaMetadata } from "../content";

export const dynamic = "force-static";
export const metadata = guineaMetadata("en");

export default function Page() {
  return <GuineaLandingPage locale="en" />;
}
