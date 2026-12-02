import type { AnchorHTMLAttributes, ReactNode } from "react";

interface SafeExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href?: string;
  children: ReactNode;
}

export function SafeExternalLink({
  href,
  children,
  ...props
}: SafeExternalLinkProps) {
  if (!href?.startsWith("https://")) return null;

  return (
    <a href={href} rel="noopener noreferrer" target="_blank" {...props}>
      {children}
    </a>
  );
}
