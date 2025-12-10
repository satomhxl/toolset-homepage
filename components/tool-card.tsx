"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, Calculator, Link2, LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Tool {
  name: string
  description: string
  icon: string
  url: string
  color: string
}

interface ToolCardProps {
  tool: Tool
}

const iconMap: Record<string, LucideIcon> = {
  Calculator,
  Link2,
}

export function ToolCard({ tool }: ToolCardProps) {
  const Icon = iconMap[tool.icon] || Calculator

  return (
    <a href={tool.url} target="_blank" rel="noopener noreferrer">
      <Card className="group h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 border-border/60 bg-card/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center", tool.color)}>
              <Icon className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
          </div>
          <h3 className="font-medium text-base mb-2 group-hover:text-foreground transition-colors">{tool.name}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
        </CardContent>
      </Card>
    </a>
  )
}
