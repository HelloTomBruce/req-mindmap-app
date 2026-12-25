import * as React from 'react';
import { Dialog as DialogPrimitive } from 'radix-ui';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function Dialog({ modal = true, ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" modal={modal} {...props} />;
}

function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        'fixed inset-0 z-[10000] bg-black/45 backdrop-blur-[2px]',
        'duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0',
        className
      )}
      {...props}
    />
  );
}

function DialogCloseMark({ className }: { className?: string }) {
  return (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      data-part="x"
      className={cn(
        'absolute end-4 top-4 z-[20] grid size-8 cursor-pointer place-items-center rounded-[var(--radius-sm)] text-[var(--ll-ink-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--ll-ink)]',
        className
      )}
    >
      <span aria-hidden="true" className="text-lg leading-none">
        ×
      </span>
      <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  onInteractOutside,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-none">
        <DialogPrimitive.Content
          {...props}
          onInteractOutside={(e) => {
            onInteractOutside?.(e);
            if ((e.target as Element | null)?.closest?.('[data-sonner-toaster]'))
              e.preventDefault();
          }}
          className={cn(
            'pointer-events-auto relative w-full max-w-lg m-auto outline-none focus:outline-none opacity-100',
            'duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
            className
          )}
        >
          <div
            data-slot="dialog-content"
            className={cn(
              'group/dialog relative flex flex-col w-full text-[var(--ll-ink)]',
              'p-6 sm:p-7 bg-[var(--ll-paper-card-bg)] rounded-[var(--radius-xl)] border border-[var(--border-default)] shadow-xl'
            )}
          >
            {children}
            {showCloseButton && <DialogCloseMark />}
          </div>
        </DialogPrimitive.Content>
      </div>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        'flex flex-col gap-1.5 pr-10 text-start pb-3.5 mb-4 border-b border-[var(--ll-line-soft,rgba(var(--ll-ink-rgb,24,24,27),0.1))]',
        className
      )}
      {...props}
    />
  );
}

function DialogBody({ className, tabIndex = 0, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-body"
      tabIndex={tabIndex}
      className={cn(
        '-mx-2 max-h-[min(65dvh,36rem)] min-h-0 overflow-y-auto px-2 py-1 text-[15px] text-[var(--ll-ink)] outline-hidden focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring',
        className
      )}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<'div'> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        'mt-5 pt-4 border-t border-[var(--ll-line-soft,rgba(var(--ll-ink-rgb,24,24,27),0.1))] flex flex-row items-center justify-end gap-3',
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        'text-lg font-semibold tracking-tight text-[var(--ll-ink)] flex items-center gap-2',
        className
      )}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn('text-xs text-[var(--text-muted)]', className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger
};
