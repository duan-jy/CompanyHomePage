import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { 
  Target, 
  Eye, 
  Heart,
  Award,
  Users,
  Factory,
  ArrowRight
} from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "关于我们 - 富东旺机械有限公司",
  description: "了解富东旺机械有限公司的发展历程、企业文化、核心团队和荣誉资质。二十年专注机械制造，值得信赖的合作伙伴。",
}

const values = [
  {
    icon: Target,
    title: "使命",
    description: "为客户提供高品质的机械解决方案，助力中国制造业升级转型",
  },
  {
    icon: Eye,
    title: "愿景",
    description: "成为国内领先的智能机械设备制造商和服务商",
  },
  {
    icon: Heart,
    title: "价值观",
    description: "诚信、创新、品质、服务 - 以客户为中心，以质量为生命",
  },
]

const milestones = [
  { year: "2004", title: "公司成立", description: "在东莞成立，开始从事机械零部件加工业务" },
  { year: "2008", title: "产品升级", description: "引进先进数控设备，开始自主研发数控机床产品" },
  { year: "2012", title: "规模扩张", description: "新建现代化生产基地，员工突破200人" },
  { year: "2016", title: "智能制造", description: "进军自动化设备领域，推出全系列自动化产线" },
  { year: "2020", title: "行业标杆", description: "获得国家高新技术企业认定" },
  { year: "2024", title: "持续创新", description: "成立智能制造研究院，推进数字化转型" },
]

const team = [
  { name: "张富强", role: "董事长兼总经理", description: "30年机械行业经验" },
  { name: "李东明", role: "技术总监", description: "清华大学机械工程博士" },
  { name: "王旺华", role: "生产总监", description: "20年生产管理经验" },
  { name: "陈晓燕", role: "销售总监", description: "服务500+客户" },
]

const certifications = [
  "ISO 9001 质量管理体系认证",
  "ISO 14001 环境管理体系认证",
  "ISO 45001 职业健康安全管理体系认证",
  "国家高新技术企业",
  "广东省专精特新企业",
  "AAA级信用企业",
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  关于我们
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight tracking-tight">
                  二十年专注
                  <br />
                  <span className="text-accent">精工制造</span>
                </h1>
                <p className="mt-6 text-base sm:text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
                  富东旺机械有限公司成立于2004年，是一家专业从事机械设备研发、生产和销售的现代化企业。经过二十年的发展，已成为华南地区具有影响力的机械设备制造商。
                </p>
                <div className="mt-8 flex flex-wrap gap-8">
                  <div>
                    <p className="text-4xl font-bold text-accent">20<span className="text-primary-foreground/60">+</span></p>
                    <p className="text-sm text-primary-foreground/60">年行业经验</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-accent">500<span className="text-primary-foreground/60">+</span></p>
                    <p className="text-sm text-primary-foreground/60">服务客户</p>
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-accent">200<span className="text-primary-foreground/60">+</span></p>
                    <p className="text-sm text-primary-foreground/60">专业员工</p>
                  </div>
                </div>
              </div>
              <div className="relative hidden lg:block">
                <div className="aspect-square bg-primary-foreground/5 rounded-2xl flex items-center justify-center">
                  <div className="absolute inset-6 border border-dashed border-primary-foreground/20 rounded-xl" />
                  <Factory className="h-32 w-32 text-primary-foreground/15" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">企业文化</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                我们的使命与愿景
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="text-center border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="mx-auto mb-6 h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <value.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">发展历程</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                一路走来，步步为营
              </h2>
            </div>
            <div className="relative max-w-3xl mx-auto">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={milestone.year} className={`relative flex items-start ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'} pl-10 md:pl-0`}>
                      <div className="bg-card border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
                        <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                        <h3 className="mt-1 font-semibold text-card-foreground">{milestone.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background md:-translate-x-1/2 mt-2 z-10" />
                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">核心团队</p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                专业的管理团队
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="text-center border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                      <Users className="h-8 w-8 text-muted-foreground/40" />
                    </div>
                    <h3 className="font-semibold text-card-foreground">{member.name}</h3>
                    <p className="text-sm text-primary mt-1">{member.role}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">荣誉资质</p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                  品质铸就信誉
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  我们始终坚持高标准、严要求，不断提升产品质量和服务水平，获得了多项权威认证和荣誉资质。
                </p>
                <div className="mt-8 space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-[4/3] bg-card border border-border rounded-lg flex items-center justify-center">
                    <Award className="h-12 w-12 text-muted-foreground/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-background tracking-tight">
              想要了解更多？
            </h2>
            <p className="mt-4 text-background/70 max-w-2xl mx-auto">
              欢迎来访参观我们的生产基地，或联系我们的专业团队获取更多信息
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  联系我们
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-background/25 text-background hover:bg-background/10 hover:text-background" asChild>
                <Link href="/products">查看产品</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
