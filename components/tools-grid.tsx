import { ToolCard } from "./tool-card"

const tools = [
  {
    name: "ROI Calculator",
    description: "Calculate ROI based on Semrush keyword data export",
    icon: "Calculator",
    url: "https://roi.104567.xyz/",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    name: "Clash Converter",
    description: "Convert and manage Clash subscription configurations",
    icon: "Link2",
    url: "https://clash.104567.xyz/",
    color: "bg-indigo-500/10 text-indigo-600",
  },
]

export function ToolsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {tools.map((tool) => (
        <ToolCard key={tool.name} tool={tool} />
      ))}
    </div>
  )
}
