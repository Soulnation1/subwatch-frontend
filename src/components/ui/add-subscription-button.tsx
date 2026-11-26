import type { ComponentProps } from "react";
import Button from "./button";
import { colors } from "@/styles/colors";

type Props = Partial<ComponentProps<typeof Button>>;

export default function AddButton({ accessibilityLabel = "Add", ...props }: Props) {
  return <Button icon="add"  accessibilityLabel={accessibilityLabel} {...props} />;
}