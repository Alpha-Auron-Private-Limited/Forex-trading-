import { cn } from "../utils/cn";
import dragonLogo from "../assets/alpha-auron-logo.png";

type LogoProps = {
  className?: string;
  variant?: "full" | "mark";
  size?: "normal" | "hero";
  mobileMarkOnly?: boolean;
};

// Display the supplied dragon artwork intact; the Academy name is separate HTML text.
export function Logo({ className, variant = "full", size = "normal", mobileMarkOnly = false }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Alpha Auron Academy"
      className={cn("inline-flex shrink-0 items-center gap-2.5 sm:gap-3", className)}
    >
      <img
        src={dragonLogo}
        alt=""
        width={512}
        height={512}
        decoding="async"
        className="aspect-square h-full w-auto shrink-0 object-contain"
      />
      {variant === "full" && (
        <span
          className={cn(
            "flex flex-col justify-center whitespace-nowrap leading-none",
            mobileMarkOnly && "hidden sm:flex",
          )}
        >
          <span
            className={cn(
              "font-display font-bold tracking-[0.12em] text-white",
              size === "hero" ? "text-xl sm:text-3xl" : "text-sm sm:text-base",
            )}
          >
            ALPHA AURON
          </span>
          <span
            className={cn(
              "font-display font-bold tracking-[0.28em] text-crimson",
              size === "hero" ? "mt-1.5 text-[11px] sm:text-sm" : "mt-1 text-[9px] sm:text-[10px]",
            )}
          >
            ACADEMY
          </span>
        </span>
      )}
    </span>
  );
}
