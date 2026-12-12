import clsx from "clsx";
import type { ComponentProps } from "react";

const variants = {
  gradient: "rounded-full bg-brand shadow-[0_2px_3px_rgb(0_0_0/0.18)] hover:brightness-105",
  solid: "rounded-lg bg-teal text-white hover:bg-teal-deep",
};

export function ButtonLink({
  variant = "solid",
  className,
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return (
    <a
      className={clsx(
        "inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-semibold transition duration-150 active:scale-[0.97]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
