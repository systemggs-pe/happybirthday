import { CinematicExperience } from "@/components/public/CinematicExperience";
import { getEventSettings } from "@/lib/repositories/event-settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getEventSettings();
  return <CinematicExperience settings={settings} />;
}
