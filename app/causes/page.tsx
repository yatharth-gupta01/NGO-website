import { CausesGrid } from "@/components/sections/CausesGrid";
import { JoinBanner } from "@/components/sections/JoinBanner";

export default function CausesPage() {
  return (
    <div className="pt-16 md:pt-20">
      <CausesGrid />
      <JoinBanner />
    </div>
  );
}
