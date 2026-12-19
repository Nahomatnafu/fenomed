import Image from "next/image";
import logo from "../../assets/logo/fenomed-logo.svg";
import logoWhite from "../../assets/logo/fenomed-logo-white.svg";

export function Logo({
  variant = "color",
  className = "h-10 w-auto",
  preload = false,
}: {
  variant?: "color" | "white";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={variant === "white" ? logoWhite : logo}
      alt="FenoMed Medical Equipment Importer"
      className={className}
      preload={preload}
      unoptimized
    />
  );
}
