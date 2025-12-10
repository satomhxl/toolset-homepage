import { ToolsGrid } from "@/components/tools-grid"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        {/* 左下角橙色/桃色光晕 */}
        <div className="absolute -bottom-20 -left-20 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-orange-300/40 via-amber-200/30 to-transparent blur-3xl glow-pulse" />
        {/* 右侧粉色光晕 */}
        <div className="absolute top-1/3 -right-32 h-[600px] w-[400px] rounded-full bg-gradient-to-bl from-pink-300/30 via-rose-200/20 to-transparent blur-3xl glow-pulse-delayed" />
        {/* 顶部淡蓝色微光 */}
        <div className="absolute -top-40 left-1/3 h-[300px] w-[300px] rounded-full bg-sky-100/20 blur-3xl" />
      </div>

      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-muted-foreground mb-3 text-sm tracking-wide">Welcome to</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium tracking-tight mb-6 text-balance">
            My Toolbox
          </h1>
          <p className="text-base text-muted-foreground max-w-xl mx-auto text-pretty leading-relaxed">
            A collection of useful tools I've built and deployed. Click to explore and use them.
          </p>
        </div>
        <ToolsGrid />
      </main>
      <Footer />
    </div>
  )
}
