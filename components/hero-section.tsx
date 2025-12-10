"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { OracleTitle } from "@/components/ai-oracle/OracleTitle"
import { OracleCard } from "@/components/ai-oracle/OracleCard"
import { OracleBadge } from "@/components/ai-oracle/OracleBadge"
import { OracleButton } from "@/components/ai-oracle/OracleButton"
import { FileText, Search, Brain, Sparkles, ChevronRight, Book, Database, Code, Lightbulb, RefreshCw, Star, Award, MessageSquare, ExternalLink } from "lucide-react"
import { useState, useRef } from "react"
import { useRouter } from "next/navigation"

/**
 * HeroSection 组件
 * 这是一个首页的主要部分，包含公告卡片和搜索功能区域
 * 提供了甲骨文相关内容的搜索和筛选功能
 */
export function HeroSection() {
  const router = useRouter();
  const searchInputRef = useRef<HTMLInputElement>(null);
  // 使用useState管理当前激活的标签页状态
  const [activeTab, setActiveTab] = useState('collections');
  
  // 处理公告点击 - 直接跳转到相应页面
  const handleAnnouncementClick = (announcementType: string) => {
    console.log(`点击公告: ${announcementType}`);
    // 直接跳转到公告详情页面
    router.push(`/announcement/${encodeURIComponent(announcementType)}`);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    console.log(`切换到标签页: ${tab}`);
  };

  const handleSearch = () => {
    const searchTerm = searchInputRef.current?.value || '';
    console.log(`执行搜索，关键词: ${searchTerm}，当前标签: ${activeTab}`);
    // 直接跳转到搜索结果页面
    router.push(`/search-results?term=${encodeURIComponent(searchTerm)}&tab=${encodeURIComponent(activeTab)}`);
  };

  const handleFilterClick = (filterType: string) => {
    console.log(`应用筛选条件: ${filterType}`);
    // 获取当前搜索词并跳转到搜索结果页面
    const searchTerm = searchInputRef.current?.value || '';
    router.push(`/search-results?term=${encodeURIComponent(searchTerm)}&filter=${encodeURIComponent(filterType)}&tab=${encodeURIComponent(activeTab)}`);
  };

  return (
    <section className="relative bg-gradient-to-b from-secondary/30 to-background py-16 md:py-24 bg-[url('/zr1.jpg')] bg-cover bg-center bg-fixed bg-blend-overlay opacity-95 overflow-hidden">
      {/* 装饰性AI元素 */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* 标题区域 - AI + 甲骨文主题展示 - 增强版 */}
          <div className="text-center space-y-6 pt-8 relative z-10">
            {/* 装饰性甲骨文元素 */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div className="absolute top-0 left-10 text-[120px] font-bold text-primary/5">甲</div>
              <div className="absolute bottom-0 right-10 text-[120px] font-bold text-accent/5">骨</div>
              <div className="absolute top-1/2 right-1/4 text-[100px] font-bold text-primary/5">文</div>
              <div className="absolute bottom-1/4 left-1/4 text-[100px] font-bold text-accent/5">智</div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <div className="relative">
                <Brain className="h-10 w-10 text-primary animate-pulse" />
                <div className="absolute -inset-1 bg-primary/20 rounded-full animate-ping opacity-75"></div>
              </div>
              <OracleTitle 
                  level="h1" 
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary"
                  aiAccent={false}
                >
                AI赋能甲骨文研究
              </OracleTitle>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              我们致力于将人工智能技术与古代甲骨文研究深度融合，
              通过先进的机器学习算法解读中华文明的源头密码，
              推动传统文化遗产的数字化保护与创新传承
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-8 py-6 text-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                onClick={() => router.push('/ai-dialogue')}
              >
                体验AI甲骨智能 <MessageSquare className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="secondary"
                className="px-8 py-6 text-lg transition-all duration-300 hover:shadow-lg"
                onClick={() => router.push('/technical-framework')}
              >
                探索技术架构 <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            
            {/* 技术标签 - 增强版 */}
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <OracleBadge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm">深度学习</OracleBadge>
              <OracleBadge className="bg-accent/10 text-accent border-accent/20 px-4 py-2 text-sm">自然语言处理</OracleBadge>
              <OracleBadge className="bg-secondary/10 text-secondary border-secondary/20 px-4 py-2 text-sm">知识图谱</OracleBadge>
              <OracleBadge className="bg-tertiary/10 text-tertiary border-tertiary/20 px-4 py-2 text-sm">计算机视觉</OracleBadge>
            </div>
            
            {/* 关键指标展示 - 增强版 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              <div className="bg-card/80 backdrop-blur-sm p-5 rounded-lg border border-border/30 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <div className="text-3xl font-bold text-primary">95.3%</div>
                </div>
                <div className="text-sm text-muted-foreground">AI识别准确率</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-5 rounded-lg border border-border/30 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  <div className="text-3xl font-bold text-primary">10万+</div>
                </div>
                <div className="text-sm text-muted-foreground">数字化甲骨片</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-5 rounded-lg border border-border/30 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-primary" />
                  <div className="text-3xl font-bold text-primary">5000+</div>
                </div>
                <div className="text-sm text-muted-foreground">识别甲骨文字</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm p-5 rounded-lg border border-border/30 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  <div className="text-3xl font-bold text-primary">20+</div>
                </div>
                <div className="text-sm text-muted-foreground">学术合作机构</div>
              </div>
            </div>
          </div>
          
          {/* AI + 甲骨文公告卡片 - 增强版 */}
          <div className="space-y-4">
            <OracleCard className="p-5 bg-gradient-to-r from-primary/20 to-accent/20 border-l-4 border-primary hover:from-primary/30 hover:to-accent/30 transition-all duration-300 cursor-pointer shadow-md group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/80 rounded-full animate-pulse group-hover:animate-spin">
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-primary text-lg">【AI+甲骨文重大突破】基于多模态融合的甲骨文字识别模型准确率达到95%以上</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    我们团队成功研发出新一代基于深度学习的甲骨文字符识别系统，通过融合计算机视觉、自然语言处理和知识图谱技术，
                    在国际标准测试集上取得了95.3%的准确率，超越了现有技术水平，为甲骨文研究提供了强大的智能工具。
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-primary group-hover:bg-primary/10" onClick={(e) => {
                  e.preventDefault();
                  handleAnnouncementClick('ai-breakthrough');
                }}>
                  了解更多 <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </OracleCard>
            
            <OracleCard className="p-5 bg-gradient-to-r from-accent/20 to-secondary/20 border-l-4 border-accent hover:from-accent/30 hover:to-secondary/30 transition-all duration-300 cursor-pointer shadow-md group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/80 rounded-full animate-pulse group-hover:animate-spin">
                  <Code className="h-6 w-6 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-accent text-lg">【开源发布】我们的甲骨文AI研究框架正式开源，促进学术社区协作</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    为推动甲骨文研究的智能化和数字化进程，我们决定将自主研发的核心AI算法框架开源，包括字符识别引擎、
                    语义解析模块和知识图谱构建工具，为全球学术界和工业界提供免费、高效的甲骨文研究技术支持。
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-accent group-hover:bg-accent/10" onClick={(e) => {
                  e.preventDefault();
                  handleAnnouncementClick('ai-model-open');
                }}>
                  访问GitHub <ExternalLink className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </OracleCard>
          </div>

          {/* Search Section */}
          <OracleCard className="p-8 bg-card/50 backdrop-blur">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <Button variant="ghost" className="rounded-full px-6 transition-all hover:bg-background/80" onClick={(e) => {
                  e.preventDefault();
                  handleTabChange('collections');
                }}>
                  <Book className="mr-2 h-4 w-4" />甲骨藏品库
                </Button>
                <Button variant="ghost" className="rounded-full px-6 transition-all hover:bg-background/80" onClick={(e) => {
                  e.preventDefault();
                  handleTabChange('documents');
                }}>
                  <FileText className="mr-2 h-4 w-4" />甲骨文文库
                </Button>
                <Button variant="ghost" className="rounded-full px-6 transition-all hover:bg-background/80" onClick={(e) => {
                  e.preventDefault();
                  handleTabChange('codes');
                }}>
                  <Code className="mr-2 h-4 w-4" />甲骨片片码
                </Button>
                <Button 
                  variant="ghost" 
                  className="rounded-full px-6 bg-primary/10 text-primary border border-primary/20 font-medium" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleTabChange('ai-analysis');
                  }}
                >
                  <Brain className="mr-2 h-4 w-4 animate-pulse" />AI智能分析
                </Button>
              </div>

              <div className="relative group">
                <Input 
                  ref={searchInputRef}
                  placeholder="探索AI+甲骨文的奥秘，如'天干地支'、'祭祀占卜'、'商代历史'..." 
                  className="h-14 pl-14 pr-14 text-base bg-background border-border/80 group-hover:border-primary/50 transition-colors"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground group-hover:text-primary transition-colors">
                  <Brain className="h-5 w-5" />
                </div>
                <Button size="icon" className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-md" onClick={(e) => {
                  e.preventDefault();
                  handleSearch();
                }}>
                  <Search className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-3 text-sm mt-6">
                <div className="bg-card/50 p-2 rounded-lg">
                  <span className="text-muted-foreground font-medium mr-3">常规筛选：</span>
                  <Button variant="outline" size="sm" className="rounded-full hover:bg-background" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('dynasty');
                  }}>
                    按王朝
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full hover:bg-background ml-1" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('era');
                  }}>
                    按年代
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full hover:bg-background ml-1" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('region');
                  }}>
                    按地域
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full hover:bg-background ml-1" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('category');
                  }}>
                    按分类
                  </Button>
                </div>
                
                {/* AI相关筛选 - 突出显示 */}
                <div className="bg-card/50 p-2 rounded-lg border border-primary/20">
                  <span className="text-primary font-medium mr-3">AI智能功能：</span>
                  <Button variant="outline" size="sm" className="rounded-full bg-primary/10 border-primary text-primary hover:bg-primary/20" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('ai-generated');
                  }}>
                    <Sparkles className="mr-1 h-3 w-3" />AI生成甲骨字
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full bg-accent/10 border-accent text-accent hover:bg-accent/20 ml-1" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('ai-translated');
                  }}>
                    <RefreshCw className="mr-1 h-3 w-3" />AI辅助翻译
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full bg-secondary/10 border-secondary text-secondary hover:bg-secondary/20 ml-1" onClick={(e) => {
                    e.preventDefault();
                    handleFilterClick('ai-analysis');
                  }}>
                    <Brain className="mr-1 h-3 w-3" />AI智能解析
                  </Button>
                </div>
              </div>
            </div>
          </OracleCard>
        </div>
      </div>
    </section>
  )
}