import { IconCheck } from "@/components/icons";

/** Pătratul bifat al unei alegeri. */
export function Mark({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-lg ${on ? "bg-sapphire-600 text-white" : "border-2 border-[#b9c2d4] bg-white"}`}>
      {on ? <IconCheck className="size-4" strokeWidth={3.5} /> : null}
    </span>
  );
}
