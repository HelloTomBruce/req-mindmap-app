import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "relative inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-[var(--radius-sm)] font-sans font-medium whitespace-nowrap transition-colors duration-150 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[var(--ll-focus)] focus-visible:ring-offset-1 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not(.absolute):not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-[var(--ll-marker)] text-white shadow-sm hover:bg-[var(--ll-link-hover)]',
        destructive: 'bg-[var(--ll-red)] text-white shadow-sm hover:opacity-90',
        outline:
          'border border-[var(--border-default)] bg-[var(--ll-paper)] text-[var(--ll-ink)] shadow-sm hover:bg-[var(--bg-subtle)]',
        secondary: 'bg-[var(--bg-subtle)] text-[var(--ll-ink)] hover:bg-[var(--bg-subtle-hover)]',
        ghost: 'text-[var(--ll-ink-soft)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ll-ink)]',
        link: 'text-[var(--ll-ink-you)] underline-offset-4 hover:underline'
      },
      size: {
        default: 'h-9 px-4 py-2 text-sm has-[>svg:not(.absolute)]:px-3',
        xs: "h-6 gap-1 px-2 text-xs has-[>svg:not(.absolute)]:px-1.5 [&_svg:not(.absolute):not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1.5 px-3 text-[13px] has-[>svg:not(.absolute)]:px-2.5',
        lg: 'h-10 px-6 text-[15px] has-[>svg:not(.absolute)]:px-4',
        icon: 'size-9',
        'icon-xs': "size-6 [&_svg:not(.absolute):not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-lg': 'size-10'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  disabled,
  seed: _seed,
  children,
  ref,
  onClick,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    seed?: string | number;
  }) {
  const shared = {
    'data-variant': variant ?? 'default',
    className: cn(buttonVariants({ variant, size, className })),
    ...props
  };

  if (asChild) {
    const inert = disabled
      ? {
          'aria-disabled': true as const,
          'data-disabled': '',
          tabIndex: -1,
          onClick: (e: React.MouseEvent<HTMLElement>) => e.preventDefault()
        }
      : { onClick: onClick as React.MouseEventHandler<HTMLElement> | undefined };
    return (
      <Slot.Root data-slot="button" ref={ref as React.Ref<HTMLElement>} {...shared} {...inert}>
        <Slot.Slottable>{children}</Slot.Slottable>
      </Slot.Root>
    );
  }

  return (
    <button
      data-slot="button"
      ref={ref as React.Ref<HTMLButtonElement>}
      {...shared}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export { Button, buttonVariants };
