"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { OrganizationSwitcher, UserButton, useClerk } from "@clerk/nextjs";
import { Logo } from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  MAIN_NAV_ITEMS,
  OTHER_NAV_ITEMS,
  type NavAction,
  type NavItem,
} from "@/features/dashboard/constants/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

interface NavSectionProps {
  label?: string;
  items: NavItem[];
  pathname: string;
  onAction: (action: NavAction) => void;
}

function NavSection({ label, items, pathname, onAction }: NavSectionProps) {
  return (
    <SidebarGroup>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              {item.url ? (
                // Base UI: `render` replaces Radix's `asChild`.
                <SidebarMenuButton
                  render={<Link href={item.url} />}
                  isActive={pathname === item.url}
                  tooltip={item.title}
                  className="h-9 px-3 py-2 text-[13px] tracking-tight font-medium border border-transparent data-[active=true]:border-border"
                >
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              ) : (
                <SidebarMenuButton
                  onClick={
                    item.action ? () => onAction(item.action!) : undefined
                  }
                  tooltip={item.title}
                  className="h-9 px-3 py-2 text-[13px] tracking-tight font-medium border border-transparent data-[active=true]:border-border"
                >
                  <item.icon />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();
  const clerk = useClerk();
  const { toggleSidebar } = useSidebar();

  const handleAction = (action: NavAction) => {
    switch (action) {
      case "open-organization-profile":
        clerk.openOrganizationProfile();
        break;
    }
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          {/* The logo is the sidebar toggle: logo + name when open, logo only when collapsed. */}
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip="Toggle sidebar"
              onClick={toggleSidebar}
              className="px-2 group-data-[collapsible=icon]:justify-center"
            >
              {/* `!` beats the button's own `[&_svg]:size-4` rule. */}
              <Logo className="size-6!" />
              <span className="font-semibold group-data-[collapsible=icon]:hidden">
                Resonance
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem className="">
            <OrganizationSwitcher
              hidePersonal
              fallback={
                <Skeleton className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border bg-muted" />
              }
              appearance={{
                elements: {
                  rootBox:
                    "w-full! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",
                  organizationSwitcherTrigger:
                    "w-full! justify-between! bg-background! border! border-border! rounded-md! pl-1! pr-2! py-1! gap-3! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1!",
                  organizationPreview: "gap-2!",
                  organizationPreviewAvatarBox: "size-6! rounded-sm!",
                  organizationPreviewTextContainer:
                    "text-xs! tracking-tight! font-medium! text-foreground! group-data-[collapsible=icon]:hidden!",
                  organizationPreviewMainIdentifier: "text-[13px]!",
                  organizationSwitcherTriggerIcon:
                    "size-4! text-sidebar-foreground group-data-[collapsible=icon]:hidden!",
                },
              }}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavSection
          items={MAIN_NAV_ITEMS}
          pathname={pathname}
          onAction={handleAction}
        />
        <NavSection
          label="Others"
          items={OTHER_NAV_ITEMS}
          pathname={pathname}
          onAction={handleAction}
        />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="pl-0.5 flex group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0">
            <div className="flex size-7 items-center justify-center">
              <ModeToggle className="size-7" />
            </div>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <div>
              <UserButton
                showName
                fallback={
                  <Skeleton className="h-8.5 w-full group-data-[collapsible=icon]:size-8 rounded-md border border-border bg-muted" />
                }
                appearance={{
                  elements: {
                    rootBox:
                      "w-full! py-0.5 bg-background border border-border group-data-[collapsible=icon]:border-none group-data-[collapsible=icon]:bg-transparent! hover:cursor-pointer rounded-md group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:flex! group-data-[collapsible=icon]:justify-center!",
                    userButtonTrigger:
                      "w-full! justify-between! rounded-md! pl-1! pr-2! py-1! shadow-[0px_1px_1.5px_0px_rgba(44,54,53,0.03)]! group-data-[collapsible=icon]:w-auto! group-data-[collapsible=icon]:p-1! group-data-[collapsible=icon]:after:hidden! [--border:color-mix(in_srgb,transparent,var(--clerk-color-neutral,#000000)_15%)]!",
                    userButtonBox: "flex-row-reverse! gap-2!",
                    userButtonOuterIdentifier:
                      "text-[13px]! tracking-tight! font-medium! text-foreground! pl-0! group-data-[collapsible=icon]:hidden!",
                    userButtonAvatarBox: "size-6!",
                  },
                }}
              />
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
