'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

function Kbd({
  className,
  seed: _seed,
  ref,
  ...props
}: React.ComponentProps<'kbd'> & {
  seed?: string | number;
}) {
  return (
    <kbd
      data-slot="kbd"
      ref={ref}
      className={cn(
        'inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-[var(--border-default)] border-b-2 bg-[var(--ll-paper)] px-1.5 font-sans text-[11px] leading-none font-medium whitespace-nowrap text-[var(--ll-ink-muted)] select-none',
        "[&_svg]:pointer-events-none [&_svg:not(.absolute):not([class*='size-'])]:size-3",
        '[[data-slot=tooltip-content]_&]:text-inherit',
        className
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn('inline-flex items-center gap-1', className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
