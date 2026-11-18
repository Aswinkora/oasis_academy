import { isPlaceholder } from "@/config/academy";
import { cn } from "@/lib/utils";

/** Renders an editable academy value; placeholders get a dashed gold underline. */
export function Editable({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn(isPlaceholder(value) && "placeholder-value", className)}>{value}</span>
  );
}
