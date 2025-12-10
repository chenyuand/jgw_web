"use client"

import { useState, useEffect } from 'react'
import { PageTemplate } from '@/components/common/PageTemplate'
import { OracleTitle, OracleCard, OracleBadge, OracleButton } from '@/components/ai-oracle'
import { Brain, Database, Sparkles, Search, Eye, BarChart3, Globe, Rotate3D, Zap, Download, Share2, BookmarkPlus, ZoomIn, ChevronRight, Filter, Layers, History, BookOpen, PieChart } from 'lucide-react'

// 交互式AI演示组件
interface AnalysisResult {
  image: string;
  characters: string[];
  era: string;
  interpretation: string;
  confidence: number;
  relatedItems: number;
}

function InteractiveAIDemo() {
  const [selectedTab, setSelectedTab] = useState('upload');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  
  const sampleImages = [
    { id: 1, name: '殷墟甲骨H127', image: '/oracle-1.jpg' },
    { id: 2, name: '武丁卜辞', image: '/oracle-2.jpg' },
    { id: 3, name: '田猎卜辞', image: '/oracle-3.jpg' }
  ];
  
  const handleAnalyze = (image: string) => {
    setIsAnalyzing(true);
    
    // 模拟AI分析过程
    setTimeout(() => {
      setAnalysisResult({
        image,
        characters: ['王', '卜', '贞', '年', '雨'],
        era: '商代晚期（约公元前1046年）',
        interpretation: `这是一片关于农业丰收的卜辞，大意是："王占卜问今年是否会风调雨顺，有好收成。"`,
        confidence: 92,
        relatedItems: 127
      });
      setIsAnalyzing(false);
    }, 2000);
  };
  
  return (
    <div className="space-y-6">
      {/* 演示类型切换 */}
      <div className="flex border-b border-border">
        <button 
          onClick={() => setSelectedTab('upload')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${selectedTab === 'upload' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground'}`}
        >
          上传图像
        </button>
        <button 
          onClick={() => setSelectedTab('sample')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${selectedTab === 'sample' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground hover:text-foreground'}`}
        >
          示例图像
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 左侧：图像上传/选择区域 */}
        <div>
          {selectedTab === 'upload' ? (
            <div className="bg-card rounded-lg p-6 border border-border flex flex-col items-center justify-center aspect-video hover:border-primary transition-colors cursor-pointer">
              <div className="w-16 h-16 border-2 border-dashed border-primary/30 rounded-full flex items-center justify-center mb-4 hover:border-primary transition-colors">
                <Eye className="h-8 w-8 text-primary/50" />
              </div>
              <h4 className="font-medium mb-1">拖放或点击上传甲骨图像</h4>
              <p className="text-xs text-muted-foreground text-center">支持 JPG, PNG, WEBP 格式，最大 10MB</p>
              <OracleButton className="mt-4" variant="secondary">
                选择图片
              </OracleButton>
            </div>
          ) : (
            <div className="space-y-4">
              {sampleImages.map((image) => (
                <div 
                  key={image.id} 
                  className="bg-card rounded-lg p-4 border border-border flex gap-4 hover:border-primary hover:shadow-md transition-all cursor-pointer"
                  onClick={() => handleAnalyze(image.image)}
                >
                  <div className="w-20 h-20 bg-primary/5 rounded flex-shrink-0 flex items-center justify-center">
                    <div className="h-8 w-8 text-primary/30 flex items-center justify-center">
                      <Eye size={24} />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-medium">{image.name}</h4>
                    <p className="text-xs text-muted-foreground">点击进行AI分析</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* 右侧：分析结果展示 */}
        <div className="bg-card rounded-lg p-6 border border-border">
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
              <h4 className="font-medium mb-1">AI正在分析甲骨文字...</h4>
              <p className="text-xs text-muted-foreground text-center">
                正在应用深度学习模型识别文字特征、分析刻划风格并进行内容解读
              </p>
            </div>
          ) : analysisResult ? (
            <div className="space-y-4">
              <h4 className="font-medium text-primary flex items-center gap-2">
                <Brain className="h-4 w-4" />
                AI识别结果
              </h4>
              
              {/* 识别出的文字 */}
              <div className="p-3 bg-primary/5 rounded-lg">
                <div className="text-sm font-medium mb-2">识别出的文字</div>
                <div className="flex flex-wrap gap-2">
                  {analysisResult?.characters.map((char: string, idx: number) => (
                    <OracleBadge key={idx} className="text-base py-1 px-3">
                      {char}
                    </OracleBadge>
                  ))}
                </div>
              </div>
              
              {/* 年代推断 */}
              <div className="p-3 bg-primary/5 rounded-lg">
                <div className="text-sm font-medium mb-1">年代推断</div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{analysisResult?.era}</span>
                  <OracleBadge variant="secondary" size="sm">
                    置信度: {analysisResult?.confidence}%
                  </OracleBadge>
                </div>
              </div>
              
              {/* 内容解读 */}
              <div className="p-3 bg-primary/5 rounded-lg">
                <div className="text-sm font-medium mb-1">内容解读</div>
                <p className="text-sm text-muted-foreground">
                  {analysisResult?.interpretation}
                </p>
              </div>
              
              {/* 相关推荐 */}
              <div className="p-3 bg-primary/5 rounded-lg">
                <div className="text-sm font-medium mb-1">相关藏品</div>
                <button className="text-xs text-primary hover:underline flex items-center gap-1">
                  查看 {analysisResult?.relatedItems} 件相似藏品
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
              
              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <OracleButton variant="secondary" size="sm" href="#">
                  <Download className="h-3 w-3 mr-1" />
                  导出结果
                </OracleButton>
                <OracleButton size="sm">
                  <Share2 className="h-3 w-3 mr-1" />
                  分享
                </OracleButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Brain className="h-12 w-12 text-primary/20 mb-4" />
              <h4 className="font-medium mb-1">请上传或选择甲骨图像</h4>
              <p className="text-xs text-muted-foreground">
                AI将自动识别甲骨上的文字，分析其年代和内容含义
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 辅助图标组件
interface ImageIconProps {
  icon: React.ReactNode;
  title: string;
  className?: string;
}

function ImageIcon(props: ImageIconProps) {
  return (
    <svg className={props.className}
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}

export default function DigitalCollectionPage() {
  return (
    <PageTemplate 
      title="AI赋能数字甲骨藏" 
      content={
        <div className="space-y-12 max-w-6xl mx-auto">
          {/* 英雄区域 */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-accent/90 text-white p-8 md:p-12">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 text-6xl font-bold opacity-20">甲</div>
              <div className="absolute bottom-10 right-10 text-6xl font-bold opacity-20">骨</div>
              <div className="absolute top-40 right-40 text-6xl font-bold opacity-20">文</div>
            </div>
            <div className="relative z-10">
              <OracleTitle level="h1" className="text-white mb-4" aiAccent={false}>
                <span className="inline-flex items-center gap-3">
                  <Database className="h-10 w-10" />
                  AI赋能的数字甲骨馆藏
                </span>
              </OracleTitle>
              <p className="text-lg md:text-xl opacity-90 max-w-3xl">
                通过人工智能技术，我们将珍贵的甲骨藏品转化为数字化资源，并赋予其智能分析、识别和展示能力，让古老文明焕发新生。
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <Brain className="h-3 w-3 mr-1.5" />
                  AI智能识别
                </OracleBadge>
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <Rotate3D className="h-3 w-3 mr-1.5" />
                  3D数字孪生
                </OracleBadge>
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <Search className="h-3 w-3 mr-1.5" />
                  智能搜索
                </OracleBadge>
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <BarChart3 className="h-3 w-3 mr-1.5" />
                  大数据分析
                </OracleBadge>
              </div>
            </div>
          </div>

          {/* 馆藏概况 */}
          <div className="space-y-4">
            <OracleTitle>AI+甲骨文数字馆藏概况</OracleTitle>
            <div className="prose prose-slate max-w-none">
              <p>我们的数字馆藏不仅是简单的数字化，更是结合AI技术的智能数字资源库。通过高精度扫描、AI分析和3D建模，我们为每件甲骨藏品赋予了数字化身份和智能解读能力。</p>
            </div>
            
            {/* 数据统计 - 增强交互版 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <OracleCard 
                aiAccent={false} 
                className="text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <span className="text-4xl font-bold text-primary block group-hover:scale-110 transition-transform duration-300">15万+</span>
                  <span className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Database className="h-4 w-4 text-primary animate-pulse" />
                  </span>
                </div>
                <span className="text-sm text-muted-foreground mt-1 block">数字化甲骨藏品</span>
                <div className="mt-2 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 mx-auto rounded-full"></div>
              </OracleCard>
              <OracleCard 
                aiAccent={false} 
                className="text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <span className="text-4xl font-bold text-primary block group-hover:scale-110 transition-transform duration-300">4,000+</span>
                  <span className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <BookOpen className="h-4 w-4 text-primary animate-pulse" />
                  </span>
                </div>
                <span className="text-sm text-muted-foreground mt-1 block">已识别文字</span>
                <div className="mt-2 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 mx-auto rounded-full"></div>
              </OracleCard>
              <OracleCard 
                aiAccent={false} 
                className="text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <span className="text-4xl font-bold text-primary block group-hover:scale-110 transition-transform duration-300">95%</span>
                  <span className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <PieChart className="h-4 w-4 text-primary animate-pulse" />
                  </span>
                </div>
                <span className="text-sm text-muted-foreground mt-1 block">AI识别准确率</span>
                <div className="mt-2 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 mx-auto rounded-full"></div>
              </OracleCard>
              <OracleCard 
                aiAccent={false} 
                className="text-center group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative">
                  <span className="text-4xl font-bold text-primary block group-hover:scale-110 transition-transform duration-300">360°</span>
                  <span className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Rotate3D className="h-4 w-4 text-primary animate-spin" />
                  </span>
                </div>
                <span className="text-sm text-muted-foreground mt-1 block">立体展示体验</span>
                <div className="mt-2 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500 mx-auto rounded-full"></div>
              </OracleCard>
            </div>
          </div>
          
          {/* 核心功能模块 */}
          <div className="space-y-6">
            <OracleTitle>AI赋能的甲骨数字馆藏功能</OracleTitle>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* 交互式功能卡片 - AI增强展示 */}
              <OracleCard 
                className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-primary/20 hover:border-primary"
              >
                <div className="relative p-5">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mt-10 -mr-10 group-hover:bg-primary/10 transition-colors"></div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors">
                      <Eye className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">AI增强的甲骨藏品展示</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    智能识别与分析甲骨内容，提供深度解读和历史背景
                  </p>
                  
                  <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>自动识别甲骨上的文字内容</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>智能标注文字位置和解释</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>提供历史背景和研究信息</span>
                    </li>
                  </ul>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <OracleButton size="sm" className="group-hover:bg-primary group-hover:text-white transition-all">
                      浏览藏品
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </OracleButton>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </OracleCard>
              
              {/* 交互式功能卡片 - 3D展示 */}
              <OracleCard 
                className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-accent/20 hover:border-accent"
              >
                <div className="relative p-5">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 rounded-full -mt-10 -mr-10 group-hover:bg-accent/10 transition-colors"></div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-accent/10 rounded-lg text-accent group-hover:bg-accent/20 transition-colors">
                      <Rotate3D className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">交互式3D甲骨展示</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    沉浸式数字孪生体验，感受甲骨的立体魅力
                  </p>
                  
                  <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>高精度3D模型重建</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>360°旋转和缩放查看</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>刻痕深度和纹理分析</span>
                    </li>
                  </ul>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <OracleButton size="sm" className="group-hover:bg-accent group-hover:text-white transition-all">
                      3D体验
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </OracleButton>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                        <Rotate3D className="h-4 w-4 animate-spin-slow" />
                      </button>
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </OracleCard>
              
              {/* 交互式功能卡片 - 智能搜索 */}
              <OracleCard 
                className="overflow-hidden group hover:shadow-xl transition-all duration-500 border-secondary/20 hover:border-secondary"
              >
                <div className="relative p-5">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/5 rounded-full -mt-10 -mr-10 group-hover:bg-secondary/10 transition-colors"></div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-secondary/10 rounded-lg text-secondary group-hover:bg-secondary/20 transition-colors">
                      <Search className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold">甲骨智能搜索引擎</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    AI驱动的精准检索系统，快速定位目标甲骨
                  </p>
                  
                  <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>按文字内容智能搜索</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>基于图像的相似查找</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>年代、材质等多维度筛选</span>
                    </li>
                  </ul>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <OracleButton size="sm" className="group-hover:bg-secondary group-hover:text-white transition-all">
                      开始搜索
                      <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </OracleButton>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-secondary hover:bg-secondary/10 transition-colors">
                        <Filter className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded-full text-muted-foreground hover:text-secondary hover:bg-secondary/10 transition-colors">
                        <BookmarkPlus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </OracleCard>
            </div>
          </div>
          
          {/* 互动演示 - 增强版 */}
          <OracleCard className="overflow-hidden">
            <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-4">
              <div className="flex items-center gap-3">
                <Brain className="h-6 w-6 text-primary" />
                <div>
                  <OracleTitle level="h3" className="text-base font-bold">AI甲骨文字识别交互式演示</OracleTitle>
                  <p className="text-xs text-muted-foreground">体验人工智能识别甲骨文字的神奇能力</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {/* 交互式演示组件 */}
              <InteractiveAIDemo />
            </div>
          </OracleCard>
          
          {/* 大数据可视化 - 交互式 */}
          <div className="space-y-6">
            <OracleTitle>甲骨文字大数据可视化分析</OracleTitle>
            
            {/* 交互控制器 */}
            <div className="bg-background rounded-lg p-4 border border-border flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">数据筛选：</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <OracleBadge className="cursor-pointer hover:bg-primary/10">全部时期</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer hover:bg-primary/5">商代早期</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer hover:bg-primary/5">商代中期</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer hover:bg-primary/5">商代晚期</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer hover:bg-primary/5">西周早期</OracleBadge>
              </div>
            </div>
            
            {/* 交互式图表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 文字使用频率图表 */}
              <OracleCard className="hover:shadow-md transition-shadow">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold flex items-center gap-2">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      文字使用频率分析
                    </h3>
                    <div className="flex gap-1">
                      <button className="p-1 rounded text-xs hover:bg-primary/10">周</button>
                      <button className="p-1 rounded text-xs hover:bg-primary/10">月</button>
                      <button className="p-1 rounded text-xs bg-primary/10 text-primary">年</button>
                    </div>
                  </div>
                  
                  {/* 简化的交互式柱状图 */}
                  <div className="h-64 bg-background rounded-lg p-4">
                    <div className="h-full relative">
                      {/* 交互式柱状图模拟 */}
                      <div className="absolute bottom-0 left-8 w-12 bg-primary rounded-t-lg transition-all hover:bg-primary/80 hover:scale-y-105 cursor-pointer" style={{height: '90%'}}>
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">王</div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xs bg-primary text-white px-1 rounded whitespace-nowrap">98%</div>
                      </div>
                      <div className="absolute bottom-0 left-24 w-12 bg-primary/80 rounded-t-lg transition-all hover:bg-primary/60 hover:scale-y-105 cursor-pointer" style={{height: '85%'}}>
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">卜</div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xs bg-primary/80 text-white px-1 rounded whitespace-nowrap">85%</div>
                      </div>
                      <div className="absolute bottom-0 left-40 w-12 bg-primary/60 rounded-t-lg transition-all hover:bg-primary/40 hover:scale-y-105 cursor-pointer" style={{height: '70%'}}>
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">贞</div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xs bg-primary/60 text-white px-1 rounded whitespace-nowrap">70%</div>
                      </div>
                      <div className="absolute bottom-0 left-56 w-12 bg-primary/40 rounded-t-lg transition-all hover:bg-primary/20 hover:scale-y-105 cursor-pointer" style={{height: '60%'}}>
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">年</div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xs bg-primary/40 text-white px-1 rounded whitespace-nowrap">60%</div>
                      </div>
                      <div className="absolute bottom-0 left-72 w-12 bg-primary/20 rounded-t-lg transition-all hover:bg-primary/10 hover:scale-y-105 cursor-pointer" style={{height: '45%'}}>
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium">雨</div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-xs bg-primary/20 text-white px-1 rounded whitespace-nowrap">45%</div>
                      </div>
                      
                      {/* 坐标轴 */}
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-border"></div>
                      <div className="absolute bottom-0 left-0 w-0.5 bg-border h-full"></div>
                    </div>
                  </div>
                </div>
              </OracleCard>
              
              {/* 年代分布热力图 */}
              <OracleCard className="hover:shadow-md transition-shadow">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold flex items-center gap-2">
                      <Globe className="h-4 w-4 text-accent" />
                      年代分布热力图
                    </h3>
                    <button className="text-xs text-primary hover:underline flex items-center gap-1">
                      查看详情
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                  
                  {/* 简化的交互式热力图 */}
                  <div className="h-64 bg-background rounded-lg p-4 relative">
                    <div className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-2 p-4">
                      <div className="bg-primary/90 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all relative">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">殷墟</div>
                        <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-xs bg-primary/90 text-white px-1 rounded whitespace-nowrap">45,000片</div>
                      </div>
                      <div className="bg-primary/60 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">郑州</div>
                      </div>
                      <div className="bg-primary/30 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">西安</div>
                      </div>
                      <div className="bg-primary/10 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">洛阳</div>
                      </div>
                      <div className="bg-primary/40 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">济南</div>
                      </div>
                      
                      <div className="bg-primary/20 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">邢台</div>
                      </div>
                      <div className="bg-primary/70 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">安阳</div>
                      </div>
                      <div className="bg-primary/50 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">商丘</div>
                      </div>
                      <div className="bg-primary/20 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">徐州</div>
                      </div>
                      <div className="bg-primary/10 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">南京</div>
                      </div>
                       
                      <div className="bg-primary/10 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">成都</div>
                      </div>
                      <div className="bg-primary/30 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">荆州</div>
                      </div>
                      <div className="bg-primary/20 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">武汉</div>
                      </div>
                      <div className="bg-primary/10 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">长沙</div>
                      </div>
                      <div className="bg-primary/10 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">广州</div>
                      </div>
                       
                      <div className="col-span-5 flex items-center justify-center text-xs text-muted-foreground">
                        中国甲骨出土遗址分布热力图
                      </div>
                    </div>
                  </div>
                </div>
              </OracleCard>
            </div>
          </div>
          
          {/* 技术创新 */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/20">
            <OracleTitle level="h3" className="mb-4">技术创新亮点</OracleTitle>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-sm font-medium">超分辨率图像重建</strong>
                    <p className="text-xs text-muted-foreground">AI技术将模糊不清的甲骨文字修复至可辨识状态</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-sm font-medium">多模态数据融合</strong>
                    <p className="text-xs text-muted-foreground">结合图像、文本和3D模型的综合分析系统</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-sm font-medium">智能知识图谱</strong>
                    <p className="text-xs text-muted-foreground">构建甲骨文字之间的语义关联和演变关系</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-sm font-medium">自适应学习系统</strong>
                    <p className="text-xs text-muted-foreground">持续从新数据中学习，提高识别和分析准确率</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 甲骨文字库浏览组件 - 新增 */}
          <div className="space-y-6">
            <OracleTitle>甲骨文字库浏览</OracleTitle>
            
            <div className="bg-background rounded-lg p-6 border border-border">
              {/* 文字分类标签 */}
              <div className="flex flex-wrap gap-2 mb-6">
                <OracleBadge className="cursor-pointer">全部文字</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">天象类</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">人事类</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">动物类</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">植物类</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">器物类</OracleBadge>
                <OracleBadge variant="secondary" className="cursor-pointer">抽象类</OracleBadge>
              </div>
              
              {/* 文字库网格 - 交互式 */}
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-4">
                {['王', '卜', '贞', '年', '雨', '日', '月', '星', '山', '水', '田', '禾', '牛', '羊', '豕', '马', '人', '手', '足', '目', '耳', '口', '心', '言', '戈', '弓', '车', '舟'].map((char, index) => (
                  <div 
                    key={index} 
                    className="aspect-square bg-card rounded-lg border border-border flex flex-col items-center justify-center p-2 hover:border-primary hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="text-2xl font-bold mb-1 group-hover:scale-110 transition-transform">{char}</div>
                    <div className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      {index % 3 === 0 ? '象形' : index % 3 === 1 ? '会意' : '形声'}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <OracleButton variant="outline" size="sm">
                  加载更多文字
                  <ChevronRight className="ml-1 h-4 w-4" />
                </OracleButton>
              </div>
            </div>
          </div>
          
          {/* 结语 - 增强版 */}
          <div className="text-center space-y-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-8 border border-primary/20">
            <OracleTitle level="h3">探索古老文明的数字化未来</OracleTitle>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              通过AI技术，我们正在重新定义甲骨文研究的边界。我们的数字馆藏不仅是文化遗产的保存，更是连接古今的桥梁，让更多人能够亲近和理解这一伟大的文明遗产。
            </p>
            <OracleButton 
              icon 
              fullWidth 
              className="max-w-xs mx-auto group hover:shadow-lg transition-all"
            >
              开启AI甲骨探索之旅
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </OracleButton>
          </div>
        </div>
      }
    />
  )
}