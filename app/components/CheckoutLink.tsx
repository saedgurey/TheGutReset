"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { CHECKOUT_URL } from "../lib/site";

declare global {
  interface Window {
    rdt?: (...args: unknown[]) => void;
  }
}

type CheckoutLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export default function CheckoutLink({
  onClick,
  children,
  ...props
}: CheckoutLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    try {
      window.rdt?.("track", "AddToCart", {
        currency: "USD",
        value: 34,
        itemCount: 1,
      });
    } catch {
      // Tracking must never block navigation to checkout.
    }
    onClick?.(event);
  };

  return (
    <a href={CHECKOUT_URL} {...props} onClick={handleClick}>
      {children}
    </a>
  );
}
