"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, X, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "首页", href: "/" },
  { name: "产品中心", href: "/products" },
  { name: "关于我们", href: "/about" },
  { name: "联系我们", href: "/contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center gap-6">
              <span className="opacity-80">专业机械设备制造商 | 20年行业经验</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="tel:4008888888" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <Phone className="h-3.5 w-3.5" />
                <span>400-888-8888</span>
              </a>
              <span className="opacity-60">|</span>
              <a href="mailto:contact@fudongwang.com" className="hover:opacity-80 transition-opacity">
                contact@fudongwang.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={cn(
        "sticky top-0 z-50 bg-background transition-shadow duration-300",
        scrolled && "shadow-md"
      )}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="h-10 w-10 lg:h-11 lg:w-11 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg lg:text-xl">富</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-base lg:text-lg text-foreground leading-tight tracking-tight">富东旺机械</span>
                <span className="text-[10px] lg:text-xs text-muted-foreground tracking-wider">FUDONGWANG</span>
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors rounded-md",
                    pathname === item.href 
                      ? "text-primary" 
                      : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                  )}
                >
                  {item.name}
                  {pathname === item.href && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              ))}
            </div>
            
            {/* Desktop CTA */}
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <Button asChild>
                <Link href="/contact">
                  获取报价
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center gap-3">
              <a 
                href="tel:4008888888" 
                className="flex items-center justify-center h-10 w-10 rounded-md text-primary"
              >
                <Phone className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex items-center justify-center h-10 w-10 rounded-md text-foreground hover:bg-muted transition-colors"
              >
                <span className="sr-only">打开菜单</span>
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className={cn(
          "lg:hidden fixed inset-x-0 top-16 bottom-0 bg-background z-40 transform transition-transform duration-300 ease-in-out",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}>
          <div className="flex flex-col h-full">
            <nav className="flex-1 px-4 py-6 overflow-y-auto">
              <div className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-4 py-4 rounded-lg text-base font-medium transition-colors",
                      pathname === item.href 
                        ? "bg-primary/10 text-primary" 
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {item.name}
                    <ChevronRight className="h-5 w-5 opacity-40" />
                  </Link>
                ))}
              </div>
            </nav>
            
            <div className="border-t border-border p-4 space-y-4">
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">咨询热线</p>
                  <p className="font-semibold text-foreground">400-888-8888</p>
                </div>
              </div>
              <Button asChild className="w-full" size="lg">
                <Link href="/contact">获取免费报价</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
