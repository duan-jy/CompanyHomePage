import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const navigation = {
  products: [
    { name: "数控机床", href: "/products" },
    { name: "自动化设备", href: "/products" },
    { name: "精密零部件", href: "/products" },
    { name: "定制服务", href: "/products" },
  ],
  company: [
    { name: "关于我们", href: "/about" },
    { name: "企业文化", href: "/about" },
    { name: "发展历程", href: "/about" },
    { name: "荣誉资质", href: "/about" },
  ],
  support: [
    { name: "联系我们", href: "/contact" },
    { name: "售后服务", href: "/contact" },
    { name: "技术支持", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        页脚
      </h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">富</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-background leading-tight">富东旺机械</span>
                <span className="text-xs text-background/50 tracking-wider">FUDONGWANG MACHINERY</span>
              </div>
            </div>
            <p className="text-sm text-background/60 leading-relaxed max-w-sm">
              专业从事机械设备研发、生产和销售的现代化企业，为客户提供高品质的机械解决方案。
            </p>
            <div className="space-y-3 pt-2">
              <a href="tel:4008888888" className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                <span>400-888-8888</span>
              </a>
              <a href="mailto:contact@fudongwang.com" className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@fudongwang.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>广东省东莞市长安镇工业园区88号</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-background">产品中心</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {navigation.products.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/60 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-background">关于我们</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/60 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-background">客户服务</h3>
                <ul role="list" className="mt-4 space-y-3">
                  {navigation.support.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm text-background/60 hover:text-background transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-background/40">
              &copy; 2024 富东旺机械有限公司 版权所有
            </p>
            <div className="flex gap-6 text-xs text-background/40">
              <Link href="#" className="hover:text-background/60 transition-colors">隐私政策</Link>
              <Link href="#" className="hover:text-background/60 transition-colors">使用条款</Link>
              <Link href="#" className="hover:text-background/60 transition-colors">粤ICP备XXXXXXXX号</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
