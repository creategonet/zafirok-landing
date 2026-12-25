import Image from "next/image";
import type { TypeId } from "@/lib/configurator";

/**
 * Fotografia domeniului; „Alt domeniu” nu are una, deci primește un semn simplu,
 * patru pătrate din care unul e al lui. `small` e pătratul de 320 px, pentru cercuri și liste.
 */
export function TypePhoto({ id, className, eager, small }: { id: TypeId; className: string; eager?: boolean; small?: boolean }) {
  if (id === "other") {
    return (
      <span aria-hidden className={`grid place-items-center bg-sapphire-50 text-accent ${className}`}>
        <svg viewBox="0 0 24 24" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
          <path d="M4.75 4h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5A.75.75 0 0 1 4 9.25v-4.5A.75.75 0 0 1 4.75 4ZM14.75 4h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75ZM4.75 14h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75ZM17 14v6M14 17h6" />
        </svg>
      </span>
    );
  }
  return (
    <Image
      src={small ? `/domenii/mici/${id}.webp` : `/domenii/${id}.webp`}
      alt=""
      width={small ? 320 : 720}
      height={small ? 320 : 540}
      // Fișierele au deja mărimea și formatul din pagină.
      unoptimized
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      // Fotografiile văzute primele se desenează odată cu pagina, nu cu o clipă mai târziu.
      decoding={eager ? "sync" : "async"}
      className={`bg-mist object-cover ${className}`}
    />
  );
}
