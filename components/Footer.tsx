import { Separator } from "./ui/separator";



export default function Footer() {
  return (
    <footer className="w-full min-w-0">
      <Separator className="mb-4" />
      <p className="text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} QuoteMaster. Fast, accurate quoting for modern sales teams.
      </p>
    </footer>
  )
}