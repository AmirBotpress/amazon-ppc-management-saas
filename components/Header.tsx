import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="w-full min-w-0 border-b bg-background/95 px-4 py-3 backdrop-blur md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <Link to="/" className="text-lg font-semibold tracking-tight text-foreground">
          QuoteMaster
        </Link>
        <Button asChild size="sm">
          <Link to="/dashboard">Open Dashboard</Link>
        </Button>
      </div>
    </header>
  )
}