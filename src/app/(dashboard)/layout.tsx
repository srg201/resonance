import { SidebarInset } from "@/components/ui/sidebar"
import DashboardSidebar from "@/features/dashboard/components/dashboard-sidebar"
import { DashboardSidebarProvider } from "@/features/dashboard/components/dashboard-sidebar-provider"

interface DashboardLayoutProps {
  children: React.ReactNode
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <DashboardSidebarProvider className="h-svh">
      <DashboardSidebar />
      <SidebarInset className="min-h-0 min-w-0">
        <main className="flex min-h-0 flex-1 flex-col">{children}</main>
      </SidebarInset>
    </DashboardSidebarProvider>
  )
}

export default DashboardLayout
