"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { 
  Phone, 
  Mail, 
  MapPin,
  Clock,
  MessageSquare,
  Building,
  Send,
  Headphones
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "电话咨询",
    content: "400-888-8888",
    description: "周一至周六 8:00-18:00",
  },
  {
    icon: Mail,
    title: "邮件联系",
    content: "contact@fudongwang.com",
    description: "24小时内回复",
  },
  {
    icon: MapPin,
    title: "公司地址",
    content: "广东省东莞市长安镇工业园区88号",
    description: "欢迎来访参观",
  },
  {
    icon: Clock,
    title: "工作时间",
    content: "周一至周六",
    description: "上午 8:00 - 下午 18:00",
  },
]

const services = [
  {
    icon: MessageSquare,
    title: "售前咨询",
    description: "产品选型、方案设计、报价咨询",
  },
  {
    icon: Building,
    title: "商务合作",
    description: "代理加盟、战略合作、投资洽谈",
  },
  {
    icon: Headphones,
    title: "售后服务",
    description: "技术支持、维修保养、配件供应",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("感谢您的留言，我们会尽快与您联系！")
    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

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
                联系我们
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight tracking-tight">
                期待与您
                <br />
                <span className="text-accent">携手合作</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-primary-foreground/75 leading-relaxed max-w-xl">
                无论您有任何问题或需求，我们的专业团队都将竭诚为您服务。请随时通过以下方式与我们取得联系。
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="relative -mt-8 z-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((info) => (
                <Card key={info.title} className="border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <info.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-card-foreground">{info.title}</h3>
                    <p className="mt-2 text-primary font-medium text-sm">{info.content}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{info.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Services */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-xl">在线留言</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      填写以下表单，我们会尽快与您联系
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">
                            姓名 <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="请输入您的姓名"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="company" className="text-sm font-medium text-foreground">
                            公司名称
                          </label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="请输入公司名称"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-foreground">
                            联系电话 <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="请输入联系电话"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-foreground">
                            邮箱地址
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="请输入邮箱地址"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium text-foreground">
                          咨询主题 <span className="text-destructive">*</span>
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="请输入咨询主题"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">
                          详细内容 <span className="text-destructive">*</span>
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="请详细描述您的需求..."
                          rows={5}
                          required
                        />
                      </div>
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        <Send className="mr-2 h-4 w-4" />
                        提交留言
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Services */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">服务类型</h3>
                {services.map((service) => (
                  <Card key={service.title} className="border-border hover:border-primary/30 transition-colors">
                    <CardContent className="p-5">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <service.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-card-foreground">{service.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {/* Quick Contact */}
                <Card className="bg-primary border-0">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-primary-foreground mb-2">紧急咨询热线</h4>
                    <p className="text-3xl font-bold text-primary-foreground">400-888-8888</p>
                    <p className="text-sm text-primary-foreground/70 mt-2">7x24小时技术支持</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-16 lg:py-24 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider">公司位置</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                欢迎莅临参观指导
              </h2>
            </div>
            <div className="aspect-[16/9] lg:aspect-[21/9] bg-card border border-border rounded-xl flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="h-12 w-12 text-primary/30 mx-auto" />
                <p className="mt-4 font-medium text-foreground">
                  广东省东莞市长安镇工业园区88号
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  可接入百度地图或高德地图
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
