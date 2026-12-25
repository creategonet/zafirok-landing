import Image from "next/image";
import type { TypeId } from "@/lib/configurator";

/** Fotografia domeniului; „Alt domeniu” nu are una, deci rămâne o suprafață simplă. */
export function TypePhoto({ id, className, eager }: { id: TypeId; className: string; eager?: boolean }) {
  if (id === "other") return <span aria-hidden className={`block bg-sapphire-50 ${className}`} />;
  return (
    <Image
      src={`/domenii/${id}.webp`}
      alt=""
      width={720}
      height={540}
      // Fișierele au deja mărimea și formatul din pagină.
      unoptimized
      loading={eager ? "eager" : "lazy"}
      // Fotografiile văzute primele se desenează odată cu pagina, nu cu o clipă mai târziu.
      decoding={eager ? "sync" : "async"}
      className={`bg-mist object-cover ${className}`}
    />
  );
}
