import { IconCheck } from "@/components/icons";

/** Pătratul bifat al unei alegeri. */
export function Mark({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`flex size-5 shrink-0 items-center justify-center rounded-md ${on ? "bg-sapphire-600 text-white" : "border-2 border-[#b9c2d4] bg-page dark:border-[#5a6890]"}`}>
      {on ? <IconCheck className="size-3.5" strokeWidth={3.5} /> : null}
    </span>
  );
}
