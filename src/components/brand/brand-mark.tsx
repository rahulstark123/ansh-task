import { BRAND_PRODUCT_NAME, PARENT_LOGO_PATH, PARENT_NAME, PARENT_URL } from "@/lib/site";

/** The Rasim Labs mark (public/rasim-labs-logo.svg). Decorative: the wordmark sits next to it. */
export function RasimMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={PARENT_LOGO_PATH}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 object-contain dark:invert ${className}`}
    />
  );
}

/** Logo plus product name, e.g. "Tasks". */
/** Mark, then product name with "BY RASIM LABS" beneath it. Pass textClassName to override the name colour. */
export function BrandLockup({ size = 36, className = "", textClassName = "text-zinc-900 dark:text-zinc-50" }: { size?: number; className?: string; textClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <RasimMark size={size} />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap text-[1.0625rem] font-bold tracking-[-0.01em] ${textClassName}`}>{BRAND_PRODUCT_NAME}</span>
        <span className="mt-1 whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">By {PARENT_NAME}</span>
      </span>
    </span>
  );
}

/** "An initiative by Rasim Labs" credit that links to the parent company. */
export function RasimLabsCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href={PARENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`An initiative by ${PARENT_NAME}, opens ${PARENT_URL.replace("https://", "")} in a new tab`}
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100 ${className}`}
    >
      <RasimMark size={18} />
      <span>
        An initiative by <span className="font-semibold text-zinc-900 dark:text-zinc-100">{PARENT_NAME}</span>
      </span>
    </a>
  );
}
