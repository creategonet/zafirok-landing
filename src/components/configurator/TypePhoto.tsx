import Image from "next/image";
import type { TypeId } from "@/lib/configurator";

/**
 * Fotografia domeniului; „Alt domeniu” nu are una, deci rămâne o suprafață
 * simplă. `small` e pătratul de 320 px, pentru cercuri și liste.
 */
export function TypePhoto({ id, className, eager, small }: { id: TypeId; className: string; eager?: boolean; small?: boolean }) {
  if (id === "other") return <span aria-hidden className={`block bg-sapphire-50 ${className}`} />;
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
