import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarSeparator, SidebarTrigger } from "./ui/sidebar";
import AppHeader from "./AppHeader";

import { Boxes, Cable, FileText, LayoutDashboard, PlusCircle, Settings, Users } from "lucide-react";
export default function Layout() {
  const location = useLocation();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Quotes", href: "/dashboard/quotes", icon: FileText },
    { label: "Customers", href: "/dashboard/customers", icon: Users },
    { label: "Products", href: "/dashboard/products", icon: Boxes },
    { label: "Integrations", href: "/dashboard/integrations", icon: Cable },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full min-w-0 bg-background text-foreground">
        <Sidebar variant="inset" collapsible="icon">
          <SidebarHeader className="px-3 py-3">
            <Link
              to="/dashboard"
              className="truncate text-lg font-semibold tracking-tight text-sidebar-foreground"
            >
              QuoteMaster
            </Link>
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                    isActive={location.pathname === item.href}
                  >
                    <NavLink to={item.href} className="flex items-center gap-2">
                      <item.icon className="size-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <Button asChild size="sm" className="w-full justify-start">
              <Link to="/dashboard/quotes/new">
                <PlusCircle className="size-4" />
                New Quote
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-20 border-b bg-background/95 px-4 py-3 backdrop-blur md:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <AppHeader projectName="QuoteMaster" />
            </div>
          </header>
          <main className="w-full min-w-0 flex-1 p-4 md:p-6">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}