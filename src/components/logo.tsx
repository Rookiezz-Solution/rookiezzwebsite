import Image from "next/image";
import logo from "../../public/brand/rookiezz-logo.webp";

export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return <Image src={logo} alt="Rookiezz Solutions" priority className={className} />;
}
