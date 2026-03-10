import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { 
  Settings, 
  Factory, 
  Wrench, 
  Cog,
  ArrowRight,
  CheckCircle
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "产品中心 - 富东旺机械有限公司",
  description: "富东旺机械提供数控机床、自动化设备、精密零部件等高品质机械产品，满足各行业的生产制造需求。",
}

const categories = [
  { id: "all", name: "全部产品", icon: Factory },
  { id: "cnc", name: "数控机床", icon: Settings },
  { id: "automation", name: "自动化设备", icon: Cog },
  { id: "parts", name: "精密零部件", icon: Wrench },
]

const products = [
  {
    id: 1,
    name: "VMC850立式加工中心",
    category: "数控机床",
    categoryId: "cnc",
    description: "高刚性、高精度的立式加工中心，适用于各类金属零件的铣削、钻孔、攻丝等加工",
    features: ["X/Y/Z行程: 850/500/550mm", "主轴转速: 8000rpm", "定位精度: ±0.005mm"],
    isHot: true,
  },
  {
    id: 2,
    name: "CK6150数控车床",
    category: "数控机床",
    categoryId: "cnc",
    description: "经济实用型数控车床，广泛应用于轴类、盘类零件的加工",
    features: ["最大加工直径: 500mm", "加工长度: 1000mm", "主轴转速: 2000rpm"],
    isHot: false,
  },
  {
    id: 3,
    name: "五轴联动加工中心",
    category: "数控机床",
    categoryId: "cnc",
    description: "高端五轴联动加工中心，可完成复杂曲面零件的一次装夹多面加工",
    features: ["五轴联动", "高速切削", "复杂曲面加工"],
    isHot: true,
  },
  {
    id: 4,
    name: "全自动装配生产线",
    category: "自动化设备",
    categoryId: "automation",
    description: "柔性化自动装配线，支持多品种小批量生产，提升生产效率",
    features: ["模块化设计", "快速换型", "MES系统集成"],
    isHot: true,
  },
  {
    id: 5,
    name: "智能物流输送系统",
    category: "自动化设备",
    categoryId: "automation",
    description: "智能物流输送解决方案，实现物料的自动化搬运和管理",
    features: ["AGV小车", "智能调度", "无缝对接"],
    isHot: false,
  },
  {
    id: 6,
    name: "工业机器人工作站",
    category: "自动化设备",
    categoryId: "automation",
    description: "基于工业机器人的自动化工作站，可用于焊接、搬运、装配等应用",
    features: ["六轴机器人", "视觉引导", "柔性应用"],
    isHot: false,
  },
  {
    id: 7,
    name: "精密齿轮传动箱",
    category: "精密零部件",
    categoryId: "parts",
    description: "高精度低噪音齿轮箱，广泛应用于工业机器人、自动化设备",
    features: ["精度等级: 5级", "噪音: <65dB", "效率: >96%"],
    isHot: false,
  },
  {
    id: 8,
    name: "精密主轴单元",
    category: "精密零部件",
    categoryId: "parts",
    description: "高速精密主轴单元，适用于各类数控机床和加工中心",
    features: ["最高转速: 15000rpm", "径向跳动: <0.002mm", "轴向窜动: <0.001mm"],
    isHot: true,
  },
  {
    id: 9,
    name: "直线导轨滑块",
    category: "精密零部件",
    categoryId: "parts",
    description: "高精度直线运动部件，确保机械设备的平稳运行",
    features: ["高刚性", "低摩擦", "长寿命"],
    isHot: false,
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                产品中心
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight tracking-tight">
                专业机械设备
                <br />
                <span className="text-accent">智造未来</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
                富东旺机械提供全系列高品质机械设备，从数控机床到自动化产线，满足各行业的生产制造需求。
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border bg-card sticky top-16 lg:top-[104px] z-40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={category.id === "all" ? "default" : "outline"}
                  size="sm"
                  className="flex-shrink-0"
                >
                  <category.icon className="h-4 w-4 mr-2" />
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Card key={product.id} className="group overflow-hidden border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative overflow-hidden">
                    <Factory className="h-16 w-16 text-muted-foreground/20 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                    {product.isHot && (
                      <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground border-0">
                        热销
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="text-xs mb-3">
                      {product.category}
                    </Badge>
                    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link 
                      href="/contact"
                      className="mt-5 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group/link"
                    >
                      获取报价
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Solutions */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div>
                  <p className="text-sm font-semibold text-primary uppercase tracking-wider">定制服务</p>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    需要定制化解决方案？
                  </h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    我们提供专业的定制服务，根据您的具体需求设计制造机械设备。无论是特殊规格的机床，还是全新的自动化产线，我们都能为您实现。
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "专业工程师一对一沟通",
                      "3D建模和仿真验证",
                      "全程质量控制和验收",
                      "完善的售后服务保障"
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button size="lg" asChild>
                      <Link href="/contact">
                        咨询定制服务
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-muted via-muted to-primary/5 rounded-xl flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-4 border border-dashed border-primary/20 rounded-lg" />
                    <Wrench className="h-24 w-24 text-primary/15" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
