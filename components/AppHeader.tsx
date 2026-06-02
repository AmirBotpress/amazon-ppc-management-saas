import { useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

import { Link, useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
export default function AppHeader({ projectName = "QuoteMaster" }: { projectName?: string }) {
  const location = useLocation()
  const [query, setQuery] = useState("")

  const crumbs = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean)
    if (parts.length <= 1) return []

    const nestedParts = parts.slice(1)
    return nestedParts.map((segment, index) => ({
      href: `/dashboard/${nestedParts.slice(0, index + 1).join("/")}`,
      label: segment.replace(/-/g, " ").replace(/^\w/, (char) => char.toUpperCase()),
      isLast: index === nestedParts.length - 1,
    }))
  }, [location.pathname])

  const title = crumbs.length > 0 ? crumbs[crumbs.length - 1].label : "Dashboard"

  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/dashboard">{projectName}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((crumb) => (
              <div key={crumb.href} className="flex items-center gap-1.5">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {crumb.isLast ? (
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link to={crumb.href}>{crumb.label}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </div>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
      </div>

      <div className="flex min-w-0 items-center gap-2">
        <div className="relative hidden w-56 md:block">
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search quotes, customers..."
            className="pl-8"
          />
        </div>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Bell className="size-4" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Avatar className="size-8">
          <AvatarFallback className="bg-primary text-primary-foreground">QM</AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}