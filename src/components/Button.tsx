import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md";
export type ButtonSurface = "light" | "dark";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  className?: string;
}

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    external?: undefined;
  };

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

const VARIANT_CLASSES: Record<ButtonSurface, Record<ButtonVariant, string>> = {
  light: {
    primary:
      "border border-charcoal bg-vassa-yellow text-charcoal hover:bg-vassa-yellow/90 active:bg-vassa-yellow/80 disabled:cursor-not-allowed disabled:bg-vassa-yellow/60 disabled:text-charcoal/70",
    secondary:
      "border border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-warm-white active:bg-charcoal/90 disabled:cursor-not-allowed disabled:border-charcoal/40 disabled:text-charcoal/50",
  },
  dark: {
    primary:
      "border border-vassa-yellow bg-vassa-yellow text-charcoal hover:bg-vassa-yellow/90 active:bg-vassa-yellow/80 disabled:cursor-not-allowed disabled:bg-vassa-yellow/60 disabled:text-charcoal/80",
    secondary:
      "border border-warm-white bg-transparent text-warm-white hover:bg-warm-white hover:text-charcoal active:bg-warm-white/90 disabled:cursor-not-allowed disabled:border-warm-white/40 disabled:text-warm-white/50",
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-6 py-3 text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
  surface: ButtonSurface = "light"
): string {
  return [
    "inline-flex items-center justify-center rounded-lg font-dm-sans font-medium transition-colors duration-150",
    VARIANT_CLASSES[surface][variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    surface = "light",
    className = "",
    ...rest
  } = props;

  const classes = getButtonClasses(variant, size, className, surface);

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorProps } = rest as Omit<
      LinkButtonProps,
      keyof BaseButtonProps
    >;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseButtonProps>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
