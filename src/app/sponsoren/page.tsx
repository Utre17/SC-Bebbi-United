import { buildMetadata } from "@/lib/metadata";
import { Banner } from "@/components/club";
export const metadata = buildMetadata({
  title: "Sponsoren | SC Bebbi United",
  description:
    "Unsere Sponsoren unterstützen den SC Bebbi United und die Förderung des Nachwuchses. Lernen Sie unsere Partner kennen.",
  path: "/sponsoren",
});

import { Partners, Join } from "@/components/club";
export default function Sponsors() {
  return (
    <main>
      <Banner title="Unsere Partner" photo="team" />
      <Partners full />
      <Join partner />
    </main>
  );
}
