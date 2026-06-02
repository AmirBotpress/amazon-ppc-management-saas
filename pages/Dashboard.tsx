import QuoteStatusBadge from "../components/QuoteStatusBadge";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { AlertTriangle, Boxes, Plus, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [quotes] = useState([
      { id: "Q-1042", customer: "Northstar Retail", status: "draft", total: 12490 },
      { id: "Q-1039", customer: "Apex Logistics", status: "sent", total: 32800 },
      { id: "Q-1036", customer: "Clearline Tech", status: "accepted", total: 19875 },
      { id: "Q-1030", customer: "Delta Works", status: "rejected", total: 9050 },
    ]);
    const filteredQuotes = useMemo(() => {
      if (activeFilter === "all") return quotes;
      return quotes.filter((quote) => quote.status === activeFilter);
    }, [activeFilter, quotes]);
    const [alerts, setAlerts] = useState([
      {
        id: "a1",
        title: "Low stock: AX-400 Smart Panel",
        description: "Only 2 units left while referenced in 3 draft quotes.",
        severity: "High",
      },
      {
        id: "a2",
        title: "Compatibility conflict",
        description: "Wireless Gateway v2 is incompatible with Sensor Pack Legacy.",
        severity: "Medium",
      },
    ]);
    const resolveAlert = (id: string) => {
      setAlerts((current) => current.filter((item) => item.id !== id));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">Quote performance snapshot</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
      {
      label: "Draft Quotes",
      value: 26,
      delta: "+4 today",
      image: "https://pixabay.com/get/gd5f89fde9dfe69b3a4e2f0b9e79ed4aeca9323057d925d1a825c7dc5e2edbfcb825b17036719a5425811baf5de3745a7fc322774740db6193a31fa76b8261abd_640.jpg",
      },
      {
      label: "Sent Quotes",
      value: 58,
      delta: "+9 this week",
      image: "https://pixabay.com/get/gb908ae2fa710270f1c4f5e2c9b2a96a1847b74ddba9d018aa57348bd9cb93f33653d43787291f528eca50570133c7d6f113306d45f2600ac08b569599b9c41ab_640.png",
      },
      {
      label: "Accepted Quotes",
      value: 34,
      delta: "58% win rate",
      image: "https://pixabay.com/get/g534afd9d23ff941f1b22aec4c1e4876395bb21cce7fb6bd5c399e439c07b5b890a22b585bd950390d296d2ef57d2cf534d602247704f1011d491af5d6f77e3ae_640.jpg",
      },
      {
      label: "Rejected Quotes",
      value: 8,
      delta: "-2 from last week",
      image: "https://pixabay.com/get/g146cceae2b61aebc656b9ae578fb09c8949cbc374b1ad4dc190b2dc7c38c4486b4facb60990d1197e44b7016e0c036e8_640.jpg",
      },
      ].map((metric) => (
      <Card key={metric.label} className="overflow-hidden">
      <img src={metric.image} alt={metric.label} className="h-24 w-full object-cover" />
      <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground">{metric.label}</CardTitle>
      </CardHeader>
      <CardContent>
      <div className="flex items-center justify-between gap-3">
      <p className="text-2xl font-semibold text-foreground">{metric.value}</p>
      <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
      <TrendingUp className="mr-1 size-3" />
      {metric.delta}
      </Badge>
      </div>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="grid grid-cols-1 gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Active work queue</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
      <TabsList className="grid w-full grid-cols-5 md:w-fit">
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="draft">Draft</TabsTrigger>
      <TabsTrigger value="sent">Sent</TabsTrigger>
      <TabsTrigger value="accepted">Accepted</TabsTrigger>
      <TabsTrigger value="rejected">Rejected</TabsTrigger>
      </TabsList>
      </Tabs>

      <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Quote ID</TableHead>
      <TableHead>Customer</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Total</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filteredQuotes.map((quote) => (
      <TableRow key={quote.id}>
      <TableCell className="font-medium">{quote.id}</TableCell>
      <TableCell>{quote.customer}</TableCell>
      <TableCell>
      <QuoteStatusBadge status={quote.status} />
      </TableCell>
      <TableCell>${quote.total.toLocaleString()}</TableCell>
      <TableCell>
      <div className="flex justify-end gap-2">
      <Button variant="outline" size="sm">Open</Button>
      <Button variant="ghost" size="sm">Duplicate</Button>
      <Button variant="secondary" size="sm">Share</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Inventory and compatibility alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {alerts.length === 0 ? (
      <Alert>
      <ShieldCheck className="size-4" />
      <AlertTitle>All clear</AlertTitle>
      <AlertDescription>No blocking issues right now.</AlertDescription>
      </Alert>
      ) : (
      alerts.map((alert) => (
      <Alert
      key={alert.id}
      className="border-amber-300/60 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
      >
      <AlertTriangle className="size-4" />
      <AlertTitle className="flex items-center gap-2">
      {alert.title}
      <Badge variant="outline" className="border-amber-400/60 text-amber-700 dark:text-amber-200">
      {alert.severity}
      </Badge>
      </AlertTitle>
      <AlertDescription className="mt-2 flex flex-wrap items-center justify-between gap-3">
      <span>{alert.description}</span>
      <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={() => resolveAlert(alert.id)}>
      Review Product
      </Button>
      <Button variant="secondary" size="sm" onClick={() => resolveAlert(alert.id)}>
      Override Rule
      </Button>
      </div>
      </AlertDescription>
      </Alert>
      ))
      )}
      </CardContent>
      </Card>
      </section>
  <section className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">Quick actions</h2>
      <div className="flex flex-wrap gap-3">
      <Button asChild>
      <Link to="/dashboard/quotes/new">
      <Plus className="size-4" />
      New Quote
      </Link>
      </Button>
      <Button asChild variant="outline">
      <Link to="/dashboard/customers">
      <Users className="size-4" />
      Manage Customers
      </Link>
      </Button>
      <Button asChild variant="secondary">
      <Link to="/dashboard/products">
      <Boxes className="size-4" />
      Check Inventory
      </Link>
      </Button>
      </div>
      </section>
      </div>
    </div>
  );
}