import * as React from "react"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { UserMenuButton } from "@/components/change-password-dialog"
import { SearchForm } from "@/components/search-form"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { navData, type NavItem } from "@/lib/nav-data"

import Link from "next/link"

export function AdminSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  const isUrlActive = (url: string) => {
    return pathname === url
  }

  const renderNavItem = (item: NavItem) => {
    const hasChildren = item.items && item.items.length > 0

    if (hasChildren) {
      return (
        <Collapsible defaultOpen className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel
              asChild
              className="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <CollapsibleTrigger>
                {item.title}{" "}
                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.items.map((child) => (
                    <SidebarMenuItem key={child.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isUrlActive(child.url)}
                      >
                        <Link href={child.url}>{child.title}</Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      )
    }

    return (
      <SidebarGroup className="group/collapsible">
        <SidebarGroupLabel className="text-sm text-sidebar-foreground">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isUrlActive(item.url)}>
                <Link href={item.url}>{item.title}</Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupLabel>
      </SidebarGroup>
    )
  }

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <UserMenuButton />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent className="gap-0">
        {navData.map((item) => (
          <div key={item.title}>{renderNavItem(item)}</div>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
