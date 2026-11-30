import type { MDXComponents } from "mdx/types"
import type { ComponentPropsWithoutRef } from "react"
import Link from "next/link"

const components = {
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    ),
} satisfies MDXComponents

export function useMDXComponents(): MDXComponents {
  return components
}