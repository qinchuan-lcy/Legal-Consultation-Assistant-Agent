'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { findNavItemByUrl } from '@/lib/nav-data'

export function DynamicBreadcrumb() {
  const pathname = usePathname()
  const { parent, child } = findNavItemByUrl(pathname)

  if (!parent) {
    return null
  }

  const parentUrl = child ? '#' : parent.url

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {child ? (
          <>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink asChild>
                <Link href={parentUrl}>{parent.title}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem>
              <BreadcrumbPage>{child.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : (
          <BreadcrumbItem>
            <BreadcrumbPage>{parent.title}</BreadcrumbPage>
          </BreadcrumbItem>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
