import { Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/60 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
            <Wrench className="w-4 h-4 text-background" />
          </div>
          <span className="font-medium text-lg tracking-tight">Toolbox</span>
        </div>
        <Button variant="outline" size="sm" className="rounded-full px-5 text-sm font-normal bg-transparent">
          About Me
        </Button>
      </div>
    </header>
  )
}
