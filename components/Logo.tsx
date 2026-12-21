import Link from "next/link";
import Image from "next/image";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="VARIONZA home">
      {light ? (
        <span className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-0.5">
            <Image
              src="/images/varionza-app-logo.png"
              alt=""
              width={48}
              height={48}
              className="h-full w-full object-contain"
            />
          </span>
        </span>
      ) : (
        <Image
          src="/images/varionza-logo.png"
          alt="VARIONZA"
          width={150}
          height={48}
          priority
          className="h-12 w-auto"
        />
      )}
    </Link>
  );
}
