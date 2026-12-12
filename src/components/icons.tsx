import {
  Ambulance, Baby, BedDouble, ClipboardList, FlaskConical, HeartPulse,
  ScanLine, Scissors, Siren, Smile, Stethoscope, Gem, Activity,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/site";

const map = {
  baby: Baby, scan: ScanLine, stone: Gem, kidney: Activity, heartPulse: HeartPulse,
  siren: Siren, flask: FlaskConical, scissors: Scissors, clipboard: ClipboardList,
  stethoscope: Stethoscope, smile: Smile, ambulance: Ambulance, bed: BedDouble,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = map[name];
  return <Icon strokeWidth={1.6} {...props} />;
}
