// Keep the surrounding page in the same palette only while the offer is mounted.
export const billingSurface = "tabular-nums text-[#1E2A24]! dark:text-[#E9EEEA]! [body:has(&)]:bg-[#FBF7EF]! dark:[body:has(&)]:bg-[#121613]! [--muted-foreground:#5B6660] dark:[--muted-foreground:#A3ADA7] [--ring:#1F6B4F] dark:[--ring:#9BD1AD]";
export const billingTitle = "text-[28px] leading-[1.3] font-bold tracking-[-0.01em]";
export const billingCard = "rounded-[20px] bg-white shadow-[0_1px_2px_rgba(60,40,20,.06),0_6px_20px_rgba(60,40,20,.07)] dark:bg-[#1A201C] dark:shadow-none dark:inset-ring dark:inset-ring-white/15";
export const billingPress = "motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[.98]";
export const billingAction = "study-focus flex min-h-12 w-full items-center justify-center gap-2 rounded-[14px]! px-4 py-3 text-base font-bold disabled:opacity-60 " + billingPress;
export const billingPrimary = billingAction + " min-h-14 [--primary:#1F6B4F] bg-primary text-white hover:bg-[#18563F] active:bg-[#18563F]";
export const billingSecondary = billingAction + " bg-[#E8F3EC] text-[#18563F] hover:bg-[#D9EBDF] dark:bg-[#293F34] dark:text-[#D4EFDD] dark:hover:bg-[#345242]";
export const billingField = "study-focus min-h-12 w-full min-w-0 rounded-[14px] border border-[#5B6660] bg-white px-3 text-base tabular-nums dark:border-[#A3ADA7] dark:bg-[#1A201C] dark:scheme-dark";
export const billingRadio = "study-focus size-5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-[#5B6660] bg-white checked:border-[6px] checked:border-[#1F6B4F] dark:border-[#A3ADA7] dark:bg-[#1A201C] dark:checked:border-[#9BD1AD] forced-colors:appearance-auto";
