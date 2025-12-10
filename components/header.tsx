"use client"

import { Button } from "@/components/ui/button"
import { Search, Menu } from "lucide-react"
import { useRouter } from "next/navigation"

export function Header() {
  const router = useRouter();
  
  // API响应函数 - 调用Python API并跳转到相应页面
  const handleSearchClick = () => {
    console.log('用户点击搜索按钮');
    router.push('/search-results');
  };

  const handleTranslateClick = () => {
    console.log('用户点击翻译按钮');
    router.push('/translate');
  };

  const handleMenuClick = () => {
    console.log('用户点击菜单按钮');
    // 这里可以添加打开菜单的逻辑
  };

  // 导航菜单处理函数
  const handleOracleBoneHistory = () => {
    console.log('用户点击甲骨文发展通览按钮');
    router.push('/history');
  };

  const handleAIEmpowerment = () => {
    console.log('用户点击甲骨文AI赋能按钮');
    router.push('/ai-dialogue');
  };

  const handleDigitalCollection = () => {
    console.log('用户点击数字甲骨藏按钮');
    router.push('/digital-collection');
  };

  const handleTechnicalFramework = () => {
    console.log('用户点击数字甲骨技术框架按钮');
    router.push('/technical-framework');
  };

  const handleAboutPlatform = () => {
    console.log('用户点击关于我们的平台按钮');
    router.push('/about');
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => router.push('/')}
            >
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl font-bold text-primary">甲</span>
              </div>
              <span className="text-lg font-semibold">甲骨文AI共享平台</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={handleOracleBoneHistory}
                className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                甲骨文发展通览
              </button>
              <button 
                onClick={handleAIEmpowerment}
                className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                甲骨文AI赋能
              </button>
              <button 
                onClick={handleDigitalCollection}
                className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                数字甲骨藏
              </button>
              <button 
                onClick={handleTechnicalFramework}
                className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                数字甲骨技术框架
              </button>
              <button 
                onClick={handleAboutPlatform}
                className="text-sm font-medium hover:text-primary transition-colors focus:outline-none focus:ring-1 focus:ring-primary"
              >
                关于我们的平台
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleSearchClick}>
              <Search className="h-5 w-5" />
            </Button>
            <Button className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleTranslateClick}>
              甲骨翻译
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={handleMenuClick}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
