"use client"

import { useState } from "react"

import { InlineScript } from "@/components/inline-script"
import { SidebarProvider } from "@/components/ui/sidebar"

const SIDEBAR_COOKIE = "sidebar_state"

function readSidebarCookie() {
  if (typeof document === "undefined") return false
  const match = document.cookie.match(new RegExp(`(?:^|; )${SIDEBAR_COOKIE}=([^;]*)`))
  return match?.[1] === "true"
}

const restoreSidebarState = `{var m=document.cookie.match(/(?:^|; )${SIDEBAR_COOKIE}=([^;]*)/);if(m&&m[1]==="true"){document.querySelectorAll('[data-slot="sidebar"][data-state]').forEach(function(el){el.setAttribute("data-state","expanded");el.setAttribute("data-collapsible","")})}}`

export function DashboardSidebarProvider({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const [defaultOpen] = useState(readSidebarCookie)

  return (
    <SidebarProvider defaultOpen={defaultOpen} className={className}>
      {children}
      <InlineScript html={restoreSidebarState} />
    </SidebarProvider>
  )
}
