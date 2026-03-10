import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowRight, 
  Settings, 
  Wrench, 
  Factory, 
  Award,
  Users,
  Clock,
  Shield,
  ChevronRight,
  Cog,
  Zap
} from "lucide-react"

const features = [
  {
    icon: Cog,
    title: "数控机床",
    description: "高精度数控加工设备，满足各类复杂零部件的加工需求",
  },
  {
    icon: Zap,
    title: "自动化产线",
    description: "智能化生产线解决方案，提升生产效率和产品质量",
  },
  {
    icon: Wrench,
    title: "精密零部件",
    description: "航空航天、汽车制造等领域的精密机械零部件",
  },
  {
    icon: Settings,
    title: "定制服务",
    description: "根据客户需求提供个性化的机械设备定制方案",
  },
]

const stats = [
  { value: "20", suffix: "+", label: "年行业经验" },
  { value: "500", suffix: "+", label: "服务客户" },
  { value: "1000", suffix: "+", label: "设备交付" },
  { value: "99", suffix: "%", label: "客户满意度" },
]

const products = [
  {
    title: "CNC数控加工中心",
    category: "数控机床",
    description: "高精度五轴联动加工中心，适用于复杂曲面零件加工",
  },
  {
    title: "全自动装配线",
    category: "自动化设备",
    description: "柔性化生产装配线，支持多品种小批量生产",
  },
  {
    title: "精密齿轮传动系统",
    category: "传动部件",
    description: "高精度低噪音齿轮箱，广泛应用于工业机器人",
  },
]

const advantages = [
  {
    icon: Users,
    title: "专业团队",
    description: "200+ 经验丰富的工程师",
  },
  {
    icon: Clock,
    title: "快速响应",
    description: "24小时技术支持服务",
  },
  {
    icon: Shield,
    title: "品质保证",
    description: "ISO9001质量认证",
  },
  {
    icon: Award,
    title: "行业认可",
    description: "国家高新技术企业",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-primary overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="py-20 sm:py-28 lg:py-36">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  专业机械设备制造商
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight tracking-tight text-balance">
                  精工制造
                  <br />
                  <span className="text-accent">铸就卓越品质</span>
                </h1>
                <p className="mt-6 text-base sm:text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
                  富东旺机械有限公司专注机械设备研发制造20余年，为客户提供从设计到交付的一站式解决方案。
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button size="lg" variant="secondary" className="font-medium" asChild>
                    <Link href="/products">
                      查看产品
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="bg-transparent border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" 
                    asChild
                  >
                    <Link href="/about">了解更多</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative -mt-8 z-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-card rounded-xl shadow-lg border border-border">
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label} 
                    className={cn(
                      "px-6 py-8 text-center",
                      index !== stats.length - 1 && "border-r border-border",
                      index < 2 && "lg:border-b-0 border-b border-border lg:border-b-transparent",
                      index === 1 && "border-r-0 lg:border-r"
                    )}
                  >
                    <p className="text-3xl sm:text-4xl font-bold text-primary">
                      {stat.value}<span className="text-accent">{stat.suffix}</span>
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">核心业务</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight text-balance">
                专业的机械设备解决方案
              </h2>
              <p className="mt-4 text-muted-foreground">
                从研发设计到生产制造，为您提供全方位的机械设备服务
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="group border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-card-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Products Preview Section */}
        <section className="py-20 lg:py-28 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">产品展示</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                  热门产品推荐
                </h2>
              </div>
              <Link 
                href="/products" 
                className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
              >
                查看全部产品
                <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.title} className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative overflow-hidden">
                    <Factory className="h-20 w-20 text-muted-foreground/20 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <p className="text-xs font-medium text-primary uppercase tracking-wider">{product.category}</p>
                    <h3 className="mt-2 text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                    <Link 
                      href="/products" 
                      className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group/link"
                    >
                      了解详情
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">为什么选择我们</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight text-balance">
                  值得信赖的合作伙伴
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  二十年专注机械制造领域，我们深知品质和服务的重要性。选择富东旺，选择可靠的合作伙伴。
                </p>
                <div className="mt-10 grid grid-cols-2 gap-6">
                  {advantages.map((advantage) => (
                    <div key={advantage.title} className="flex gap-4">
                      <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <advantage.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{advantage.title}</h3>
                        <p className="text-sm text-muted-foreground">{advantage.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <Button asChild>
                    <Link href="/about">
                      了解更多
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-muted via-muted to-primary/5 rounded-2xl flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-4 border border-dashed border-primary/20 rounded-xl" />
                  <Factory className="h-32 w-32 text-primary/15" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                  <p className="text-4xl font-bold">20<span className="text-accent">+</span></p>
                  <p className="text-sm text-primary-foreground/80 mt-1">年行业经验</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold text-background tracking-tight text-balance">
                  需要定制化的机械解决方案？
                </h2>
                <p className="mt-3 text-background/70">
                  联系我们的专业团队，获取免费咨询和报价
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" variant="secondary" className="font-medium" asChild>
                  <Link href="/contact">立即咨询</Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-transparent border-background/25 text-background hover:bg-background/10 hover:text-background" 
                  asChild
                >
                  <Link href="tel:4008888888">拨打电话</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
