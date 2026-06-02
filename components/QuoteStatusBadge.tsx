import { Badge } from "./ui/badge";



type QuoteStatus = "draft" | "sent" | "accepted" | "rejected"

const statusStyles: Record<QuoteStatus, { label: string; className: string }> = {
  draft: { label: "Draft", className: "bg-secondary text-secondary-foreground" },
  sent: { label: "Sent", className: "bg-blue-500 text-white" },
  accepted: { label: "Accepted", className: "bg-emerald-500 text-white" },
  rejected: { label: "Rejected", className: "bg-destructive text-destructive-foreground" },
}

export default function QuoteStatusBadge({ status }: { status: QuoteStatus }) {
  return <Badge className={statusStyles[status].className}>{statusStyles[status].label}</Badge>
}