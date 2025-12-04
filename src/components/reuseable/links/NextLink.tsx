"use client";

import Link, { LinkProps } from "next/link";
import { useLocale } from "next-intl";
import { ReactNode } from "react";

interface NextLinkProps extends LinkProps {
  title: ReactNode;
  className?: string;
}

export default function NextLink({ title, href, ...props }: NextLinkProps) {
  const locale = useLocale();
  
  // If href is a hash link or external link, use as is
  if (!href || typeof href !== 'string' || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) {
    return <Link href={href || "#"} {...props}>{title}</Link>;
  }
  
  // Add locale prefix if not already present
  const localizedHref = href.startsWith(`/${locale}`) ? href : `/${locale}${href}`;
  
  return <Link href={localizedHref} {...props}>{title}</Link>;
}
