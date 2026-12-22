"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LinkProps
  extends Omit<React.ComponentPropsWithRef<typeof Link>, "children"> {
  children: React.ReactNode;
}

const LinkComponent = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={cn(
          "rounded-md bg-transparent px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </Link>
    );
  },
);
LinkComponent.displayName = "Link";

export { LinkComponent as Link };
