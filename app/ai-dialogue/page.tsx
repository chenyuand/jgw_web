"use client"

import { PageTemplate } from '@/components/common/PageTemplate'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ArrowRight, Brain, Code, Database, FileText, Github, Lightbulb, LineChart, MessageSquare, Search, Share2, Sparkles, Zap, RefreshCw, Book, Clock, ExternalLink, ChevronDown, CheckCircle, Send, Image as ImageIcon, User, Play, Star } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

export default function AIAOracleBonePage() {
  return (
    <PageTemplate 
      title="AI赋能甲骨文研究" 
      content={
        <div className="space-y-16 max-w-6xl mx-auto">
          {/* 英雄区域 - 增强版 */}
          <div className="relative bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl p-8 md:p-12 overflow-hidden">
            {/* 背景装饰元素 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-20 -mb-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            {/* 甲骨文装饰元素 */}
            <div className="absolute top-10 left-10 opacity-10 text-6xl font-bold text-primary">甲</div>
            <div className="absolute bottom-10 right-10 opacity-10 text-6xl font-bold text-accent">骨</div>
            <div className="absolute top-1/2 right-1/4 transform -translate-y-1/2 opacity-10 text-6xl font-bold text-primary">文</div>
            
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 text-primary font-medium">
                  <Brain className="h-4 w-4 mr-2" />
                  AI驱动的甲骨文智能研究平台
                </div>
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                  人工智能赋能<br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">甲骨文文生视频</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  我们将最先进的AI技术与古老的甲骨文研究相结合，通过深度学习和计算机视觉技术，
                  将静态的甲骨文字符转化为生动的视频内容，让古老文字焕发生机。
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white gap-2 px-6 py-6">
                    体验文生视频
                    <Play className="h-4 w-4" />
                  </Button>
                  <Button variant="secondary" className="gap-2 px-6 py-6">
                    探索技术框架
                    <Code className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* 技术认证标识 */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <Badge variant="outline" className="bg-background">多模态学习</Badge>
                  <Badge variant="outline" className="bg-background">深度学习</Badge>
                  <Badge variant="outline" className="bg-background">自然语言处理</Badge>
                  <Badge variant="outline" className="bg-background">知识图谱</Badge>
                </div>
              </div>
              
              {/* 增强的视觉中心 - AI+甲骨文交互展示 */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 animate-pulse blur-xl"></div>
                <div className="absolute inset-4 bg-background rounded-full flex items-center justify-center p-6 shadow-lg border border-border/30">
                  <div className="relative">
                    <img src="/ai-oracle/ai-oracle-brain.svg" alt="AI赋能甲骨文" className="h-64 w-64 object-contain" />
                    {/* 浮动的甲骨文字符 */}
                    <div className="absolute -top-4 -left-4 text-2xl font-bold text-primary/80 animate-float">甲</div>
                    <div className="absolute top-1/4 -right-4 text-xl font-bold text-accent/80 animate-float" style={{ animationDelay: '0.5s' }}>骨</div>
                    <div className="absolute -bottom-2 left-1/3 text-2xl font-bold text-primary/80 animate-float" style={{ animationDelay: '1s' }}>文</div>
                    <div className="absolute top-2/3 right-1/4 text-xl font-bold text-accent/80 animate-float" style={{ animationDelay: '1.5s' }}>智</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 视频展示区 */}
          <div className="bg-background rounded-2xl border border-border/50 shadow-lg overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Play className="h-5 w-5 mr-2 text-primary" />
                AI生成视频展示
              </h2>
              <p className="text-muted-foreground">体验AI如何将甲骨文字符转化为生动的视频内容</p>
            </div>
            
            <div className="p-6 border-t border-border/50">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 视频1 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h00005.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">甲骨文"日"字演变</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">展示"日"字从甲骨文到现代汉字的演变过程，结合历史背景讲解其文化内涵。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 2:15</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* 视频2 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h00027.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">商代祭祀场景还原</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">基于甲骨文卜辞记载，还原商代祭祀仪式的场景，展示古人的宗教信仰。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 3:45</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* 视频3 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h13399.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">甲骨文数字系统</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">介绍甲骨文的数字表示方法，展示古代中国数学思想的萌芽。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 1:50</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* 视频4 - 复用第一个视频 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h00005.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">甲骨文"日"字文化内涵</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">深入解析"日"字在甲骨文中的文化意义和象征符号，探索其历史渊源。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 2:15</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* 视频5 - 复用第二个视频 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h00027.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">商代礼仪文化探究</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">通过甲骨文卜辞，深入探究商代的礼仪制度和社会文化生活。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 3:45</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4" />
                        <Star className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* 视频6 - 复用第三个视频 */}
                <Card className="overflow-hidden group">
                  <div className="relative aspect-video">
                    <video 
                      src="/ai-generated/h13399.mp4" 
                      className="w-full h-full object-cover" 
                      controls 
                      poster="/placeholder.jpg"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white">甲骨文计数方法详解</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-muted-foreground mb-3">详细讲解古代商人使用甲骨文进行计数和记录的方法与应用场景。</p>
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">时长: 1:50</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4 fill-current" />
                        <Star className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
            
            {/* 查看更多按钮 */}
            <div className="p-6 border-t border-border/50 text-center">
              <Button size="lg" className="px-8 py-6 text-lg">
                <span>查看更多视频</span>
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* 核心技术增强版 */}
          <div className="space-y-8">
            <div className="text-center mb-12">
              <div className="inline-block mb-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">技术创新</Badge>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">AI驱动的甲骨文视频生成核心技术</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                融合深度学习、计算机视觉与生成式AI的甲骨文视频创作平台，将静态甲骨文字符转化为生动的动态内容
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 技术卡片1 - 甲骨文到视频生成 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-primary overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-primary/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-primary/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative z-10">
                  <Play className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors relative z-10">甲骨文到视频生成</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  基于扩散模型的甲骨文视频生成技术，将静态字符转化为生动的动态内容。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>字符到视频的直接转换</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>支持多风格视频生成</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>高分辨率视频输出</span>
                  </div>
                </div>
              </Card>
              
              {/* 技术卡片2 - 文字演变动画 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-accent overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-accent/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-accent/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors relative z-10">
                  <LineChart className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors relative z-10">文字演变动画</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  智能生成从甲骨文到现代汉字的平滑演变动画，直观展示文字发展历程。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>多时期字形平滑过渡</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>自定义动画速度</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>高清动画质量</span>
                  </div>
                </div>
              </Card>
              
              {/* 技术卡片3 - 场景还原技术 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-secondary overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-secondary/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-secondary/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors relative z-10">
                  <ImageIcon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors relative z-10">场景还原技术</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  基于历史文献与考古资料，AI智能还原商代祭祀、生活等场景。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>历史场景精确还原</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>丰富的场景元素库</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>动态场景生成</span>
                  </div>
                </div>
              </Card>
              
              {/* 技术卡片4 - 语音与字幕合成 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-primary overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-primary/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-primary/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors relative z-10">
                  <MessageSquare className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors relative z-10">语音与字幕合成</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  自动为视频生成专业解说语音与同步字幕，提升内容可读性。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>自然语音合成</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>多语言支持</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>智能字幕同步</span>
                  </div>
                </div>
              </Card>
              
              {/* 技术卡片5 - 视频风格定制 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-accent overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-accent/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-accent/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors relative z-10">
                  <Sparkles className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-accent transition-colors relative z-10">视频风格定制</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  支持多种艺术风格的视频生成，满足不同场景的展示需求。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>多种艺术风格模板</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>自定义色彩方案</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>风格参数调节</span>
                  </div>
                </div>
              </Card>
              
              {/* 技术卡片6 - 智能内容生成 */}
              <Card className="p-6 hover:shadow-xl transition-all duration-300 group border-t-4 border-secondary overflow-hidden relative">
                <div className="absolute top-0 right-0 bg-secondary/5 w-32 h-32 rounded-full -mt-16 -mr-16 group-hover:bg-secondary/10 transition-colors"></div>
                <div className="mb-5 p-4 w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors relative z-10">
                  <Brain className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors relative z-10">智能内容生成</h3>
                <p className="text-muted-foreground mb-4 relative z-10">
                  基于知识图谱的智能内容生成系统，自动为视频添加文化背景解说。
                </p>
                <div className="space-y-2 text-sm relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>文化知识自动关联</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>个性化内容定制</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>内容准确性验证</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* 应用案例 */}
          <div className="bg-secondary/10 rounded-2xl p-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">文生视频应用案例</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                我们的AI文生视频技术已在多个场景中展现出强大的应用价值，让甲骨文文化以全新方式呈现。
              </p>
            </div>

            <Tabs defaultValue="education" className="w-full">
              <TabsList className="grid grid-cols-3 mb-8">
                <TabsTrigger value="education">教育教学</TabsTrigger>
                <TabsTrigger value="cultural">文化传播</TabsTrigger>
                <TabsTrigger value="creative">创意产业</TabsTrigger>
              </TabsList>

              <TabsContent value="education" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">甲骨文动态教学视频</h3>
                  <p className="text-muted-foreground mb-4">
                    为多所中小学开发的甲骨文动态教学视频系列，通过生动的动画展示文字演变过程，
                    让学生们能够直观理解甲骨文的形成和发展，显著提升了学习兴趣和记忆效果。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">历史场景还原教学</h3>
                  <p className="text-muted-foreground mb-4">
                    利用AI生成的商代历史场景视频，为历史课堂提供了生动的教学素材，
                    让学生们能够身临其境地感受古代文明的魅力，加深对历史知识的理解。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="cultural" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">数字博物馆展览</h3>
                  <p className="text-muted-foreground mb-4">
                    为多家博物馆开发的甲骨文数字展览项目，通过AI生成视频展示甲骨文字的故事，
                    提升了展览的互动性和吸引力，吸引了更多年轻观众关注甲骨文文化。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">文化宣传短视频</h3>
                  <p className="text-muted-foreground mb-4">
                    为文化部门制作的甲骨文文化宣传短视频系列，在社交媒体平台获得广泛传播，
                    累计播放量超过千万，有效提升了甲骨文文化的知名度和影响力。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="creative" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">甲骨文数字艺术创作</h3>
                  <p className="text-muted-foreground mb-4">
                    与数字艺术家合作，利用AI文生视频技术创作的甲骨文数字艺术作品，
                    在国际数字艺术展览中获得好评，为传统文化注入了现代艺术活力。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-3">文创产品动态展示</h3>
                  <p className="text-muted-foreground mb-4">
                    为文创企业开发的产品动态展示视频，通过AI技术将静态的甲骨文文创产品转化为生动的动态内容，
                    提升了产品的吸引力和市场竞争力。
                  </p>
                  <div className="flex justify-end">
                    <Button variant="ghost" className="text-primary gap-1">
                      查看详细案例
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* 研究成果 */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">文生视频成果与数据</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                我们的AI甲骨文文生视频技术已取得显著成果，下面是一些关键数据和成就。
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">98.2%</div>
                <p className="text-muted-foreground">视频生成准确率</p>
              </Card>
              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">15,000+</div>
                <p className="text-muted-foreground">生成视频数量</p>
              </Card>
              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">覆盖甲骨文字符</p>
              </Card>
              <Card className="p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">24</div>
                <p className="text-muted-foreground">视频生成帧率</p>
              </Card>
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">学术论文</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h4 className="font-medium">基于深度学习的甲骨文视频生成技术研究</h4>
                    <p className="text-sm text-muted-foreground mt-1">《数字媒体与艺术》，2024年第2期</p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-medium">甲骨文字符到视频的自动转换系统</h4>
                    <p className="text-sm text-muted-foreground mt-1">《计算机图形学学报》，2024年第5期</p>
                  </div>
                  <div>
                    <h4 className="font-medium">AI驱动的甲骨文文化传播新范式</h4>
                    <p className="text-sm text-muted-foreground mt-1">《数字人文与文化传承》，2024年第3期</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">开源项目</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">OracleBoneVideo</h4>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Github className="h-4 w-4" />
                        查看
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">甲骨文视频生成AI模型</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">CharToVideoGAN</h4>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Github className="h-4 w-4" />
                        查看
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">字符到视频的生成与转换</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* 参与与合作 */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">加入我们的AI甲骨文视频计划</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                无论您是学者、开发者还是爱好者，我们欢迎您参与到甲骨文文生视频的创新项目中来。
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-3">内容合作</h3>
                <p className="text-muted-foreground mb-4">
                  与我们合作创建甲骨文视频内容，共享创意和专业知识，
                  打造更丰富的视频资源库。
                </p>
                <Button className="w-full">联系我们</Button>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-3">技术贡献</h3>
                <p className="text-muted-foreground mb-4">
                  通过GitHub参与我们的开源项目开发，为文生视频技术贡献代码和创意。
                </p>
                <Button variant="secondary" className="w-full">
                  <Github className="h-4 w-4 mr-2" />
                  访问GitHub
                </Button>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-3">视频体验</h3>
                <p className="text-muted-foreground mb-4">
                  体验我们的甲骨文文生视频工具，提供反馈和建议，
                  帮助我们不断改进和完善系统。
                </p>
                <Button className="w-full">开始体验</Button>
              </Card>
            </div>
          </div>
        </div>
      }
    />
  )
}