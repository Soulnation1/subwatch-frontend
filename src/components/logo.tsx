import { useColors } from "@/feature/theme/theme-store";
import Svg, { Path } from "react-native-svg";

// The three ledger lines of the mark, top to bottom.
export const LOGO_PATHS = [
  "M120.00 20 L120.00 20 A80 80 0 0 1 192.42 66 L47.58 66 A80 80 0 0 1 120.00 20Z",
  "M23.38 77 L176.62 77 A80 80 0 0 1 176.62 123 L23.38 123 A80 80 0 0 1 23.38 77Z",
  "M7.58 134 L152.42 134 A80 80 0 0 1 80.00 180 L80.00 180 A80 80 0 0 1 7.58 134Z",
];

type Props = {
  size?: number;
  // Defaults to the active theme's accent so the mark follows theme changes.
  color?: string;
};

export default function Logo({ size = 32, color }: Props) {
  const colors = useColors();
  return <LogoMark size={size} color={color ?? colors.primary} />;
}

// Theme-independent variant for screens that use fixed brand colours (landing, onboarding).
export function LogoMark({ size = 32, color = "#146746" }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200">
      <Path
        fill={color}
        d="M120.00 20 L120.00 20 A80 80 0 0 1 192.42 66 L47.58 66 A80 80 0 0 1 120.00 20Z"
      />
      <Path
        fill={color}
        d="M23.38 77 L176.62 77 A80 80 0 0 1 176.62 123 L23.38 123 A80 80 0 0 1 23.38 77Z"
      />
      <Path
        fill={color}
        d="M7.58 134 L152.42 134 A80 80 0 0 1 80.00 180 L80.00 180 A80 80 0 0 1 7.58 134Z"
      />
    </Svg>
  );
}
