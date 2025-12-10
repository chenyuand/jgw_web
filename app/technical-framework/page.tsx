"use client"

import { useState } from 'react'
import { PageTemplate } from '@/components/common/PageTemplate'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Brain, Database, Code, Search, BookOpen, GitBranch, ChevronRight, ArrowRight, FileText, Cpu, RefreshCw, Sparkles, Layers, Workflow, Database as DatabaseIcon, LineChart, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default function TechnicalFrameworkPage() {
  const [expanded, setExpanded] = useState<string>('item-1')

  // 为缺失的组件创建临时替代
  const MessageSquare = (props: React.ComponentProps<typeof Sparkles>) => {
    return <Sparkles {...props} />;
  };

  const Book = (props: React.ComponentProps<typeof BookOpen>) => {
    return <BookOpen {...props} />;
  };

  return (
    <PageTemplate 
      title="AI+甲骨文技术架构"
      content={
        <div className="space-y-12">
          {/* 英雄区域 */}
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-3">
              <Brain className="h-10 w-10 text-primary animate-pulse" />
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                AI+甲骨文技术架构
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              我们构建了一套完整的AI+甲骨文技术体系，通过多模态深度学习、知识图谱和自然语言处理等先进技术，
              实现甲骨文的智能识别、语义解析和知识发现，为甲骨文研究提供前所未有的技术支持。
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm">多模态深度学习</Badge>
              <Badge className="bg-accent/10 text-accent border-accent/20 px-4 py-2 text-sm">知识图谱</Badge>
              <Badge className="bg-secondary/10 text-secondary border-secondary/20 px-4 py-2 text-sm">NLP</Badge>
              <Badge className="bg-tertiary/10 text-tertiary border-tertiary/20 px-4 py-2 text-sm">计算机视觉</Badge>
            </div>
          </div>

          {/* 技术架构图 */}
          <Card className="border-primary/20 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="flex items-center gap-2">
                <Workflow className="h-5 w-5 text-primary" />
                <CardTitle className="text-2xl font-bold">AI+甲骨文技术架构全景</CardTitle>
              </div>
              <CardDescription>
                我们的技术架构围绕AI驱动的甲骨文研究全流程设计
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="border border-border rounded-lg p-6 bg-gradient-to-br from-background to-card relative overflow-hidden">
                {/* 技术架构图内容 - 恢复完整 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                  {/* 数据层 */}
                  <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                    <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                      <Database className="h-5 w-5" />
                      数据层
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">甲骨文图像数据库</h4>
                        <p className="text-xs text-muted-foreground">15万+甲骨片高清扫描图像</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">字符标注数据集</h4>
                        <p className="text-xs text-muted-foreground">5000+字符类别，100万+标注样本</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">历史文献语料库</h4>
                        <p className="text-xs text-muted-foreground">30万+句卜辞文本与注释</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* 模型层 */}
                  <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                    <h3 className="text-xl font-bold text-accent mb-4 flex items-center gap-2">
                      <Brain className="h-5 w-5" />
                      模型层
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">多模态识别模型</h4>
                        <p className="text-xs text-muted-foreground">CNN+Transformer混合架构</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">语义解析引擎</h4>
                        <p className="text-xs text-muted-foreground">基于BERT的甲骨语文本理解</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">知识图谱构建</h4>
                        <p className="text-xs text-muted-foreground">Neo4j图数据库存储</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* 应用层 */}
                  <div className="bg-secondary/5 rounded-xl p-6 border border-secondary/20">
                    <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      应用层
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">智能识别平台</h4>
                        <p className="text-xs text-muted-foreground">高精度字符识别与断代分析</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">AI翻译系统</h4>
                        <p className="text-xs text-muted-foreground">甲骨文到现代文的智能翻译</p>
                      </div>
                      <div className="bg-white/80 p-3 rounded-lg border border-border">
                        <h4 className="font-medium text-sm">知识探索工具</h4>
                        <p className="text-xs text-muted-foreground">交互式知识图谱查询与可视化</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* 连接线 - 移至顶部避免遮挡内容 */}
                  <div className="hidden md:block absolute top-0 left-[16.66%] w-[66.66%] h-1 bg-gradient-to-r from-primary to-accent z-0"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 核心技术模块 */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">核心技术模块</h2>
            <Tabs defaultValue="module-1" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="module-1">文字识别</TabsTrigger>
                <TabsTrigger value="module-2">语义解析</TabsTrigger>
                <TabsTrigger value="module-3">知识图谱</TabsTrigger>
                <TabsTrigger value="module-4">智能搜索</TabsTrigger>
              </TabsList>
              <TabsContent value="module-1">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Search className="h-5 w-5 text-primary" />
                      <CardTitle>甲骨文高精度识别</CardTitle>
                    </div>
                    <CardDescription>基于深度学习的甲骨文字符识别系统</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* 文字识别模块内容 - 恢复完整 */}
                    <div className="space-y-4">
                      <div className="bg-primary/5 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">技术架构</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">图像预处理</h5>
                            <p className="text-xs text-muted-foreground">去噪、二值化、轮廓提取</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">字符检测</h5>
                            <p className="text-xs text-muted-foreground">YOLOv8改进版，适应甲骨文字符特点</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">字符识别</h5>
                            <p className="text-xs text-muted-foreground">Vision Transformer + 迁移学习</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">性能指标</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>常见字识别准确率：98.5%</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>生僻字识别准确率：85.2%</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>单张甲骨片识别速度：&lt;2秒</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">特色功能</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>自动断代分析</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>残字补全技术</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>多版本对照识别</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="module-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-accent" />
                      <CardTitle>语义解析与理解</CardTitle>
                    </div>
                    <CardDescription>理解甲骨文文本的含义与上下文关系</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* 语义解析模块内容 - 恢复完整 */}
                    <div className="space-y-4">
                      <div className="bg-accent/5 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">技术架构</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">词法分析</h5>
                            <p className="text-xs text-muted-foreground">特殊词典构建、分词算法优化</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">句法分析</h5>
                            <p className="text-xs text-muted-foreground">基于依存句法的卜辞结构分析</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">语义理解</h5>
                            <p className="text-xs text-muted-foreground">BERT预训练模型 + 领域微调</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">核心能力</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>卜辞类型自动分类</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>祭祀活动识别与分析</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>天文气象记录提取</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>人物关系网络构建</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">知识增强</h4>
                          <p className="text-sm mb-3">结合历史文献和考古学知识，我们建立了完整的知识增强体系：</p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>商代职官体系知识库</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>祭祀礼仪知识图谱</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>历史地名古今对照</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="module-3">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-secondary" />
                      <CardTitle>甲骨文知识图谱</CardTitle>
                    </div>
                    <CardDescription>构建甲骨文字符与语义的关联网络</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* 知识图谱模块内容 - 恢复完整 */}
                    <div className="space-y-4">
                      <div className="bg-secondary/5 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">知识图谱结构</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">核心实体类型</h5>
                            <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                              <li>• 甲骨文字符</li>
                              <li>• 卜辞内容</li>
                              <li>• 历史人物</li>
                              <li>• 祭祀活动</li>
                              <li>• 天文现象</li>
                            </ul>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">主要关系类型</h5>
                            <ul className="text-xs text-muted-foreground space-y-1 mt-1">
                              <li>• 字形演变关系</li>
                              <li>• 同义/近义关系</li>
                              <li>• 上下文关联</li>
                              <li>• 人物-事件关联</li>
                              <li>• 时间-空间关联</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">构建技术</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>NLP实体识别与关系抽取</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>半自动化知识标注工具</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>图数据库存储与查询优化</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>知识推理与补全算法</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">应用价值</h4>
                          <p className="text-sm mb-3">知识图谱为甲骨文研究提供了新的视角：</p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>发现字符之间的隐含关联</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>辅助历史事件的重建与验证</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>支持多维度的知识查询</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>为AI翻译提供知识支持</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="module-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-tertiary" />
                      <CardTitle>智能搜索与发现</CardTitle>
                    </div>
                    <CardDescription>多维度智能检索甲骨文资源</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* 智能搜索模块内容 - 恢复完整 */}
                    <div className="space-y-4">
                      <div className="bg-tertiary/5 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">搜索技术架构</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">多模态索引</h5>
                            <p className="text-xs text-muted-foreground">图像特征与文本特征融合</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">语义检索</h5>
                            <p className="text-xs text-muted-foreground">基于向量相似度的语义匹配</p>
                          </div>
                          <div className="bg-white/80 p-3 rounded border border-border">
                            <h5 className="text-sm font-medium">个性化排序</h5>
                            <p className="text-xs text-muted-foreground">基于用户行为的结果优化</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">搜索能力</h4>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>甲骨文字符图像搜索</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>卜辞内容语义搜索</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>多语言混合检索</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>跨媒体关联检索</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">智能推荐</h4>
                          <p className="text-sm mb-3">基于用户兴趣和查询历史，提供个性化内容推荐：</p>
                          <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>相似甲骨片推荐</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>相关研究文献推荐</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>个性化知识发现</span>
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>实时热门内容推荐</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* 技术特点 */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">技术特点与创新</h2>
            <Accordion type="single" collapsible defaultValue={expanded} onValueChange={setExpanded} className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="font-semibold">多模态融合技术</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {/* 技术特点内容 - 恢复完整 */}
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      我们创新性地将图像识别、文本分析和知识图谱等多种技术模态进行深度融合，构建了全方位的甲骨文理解系统。
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-primary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">图像-文本对齐</h4>
                        <p className="text-xs text-muted-foreground">
                          通过注意力机制实现甲骨文字符图像与其语义表示的精确对齐，提高识别和理解的准确性。
                        </p>
                      </div>
                      <div className="bg-primary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">跨模态知识迁移</h4>
                        <p className="text-xs text-muted-foreground">
                          将现代汉字的语义知识迁移到甲骨文字符理解中，解决甲骨文语料不足的问题。
                        </p>
                      </div>
                      <div className="bg-primary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">融合推理框架</h4>
                        <p className="text-xs text-muted-foreground">
                          设计了专门的融合推理算法，综合利用多模态信息进行联合推理，提高结果的可靠性。
                        </p>
                      </div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-border">
                      <h4 className="font-medium mb-2 text-sm flex items-center gap-1">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <span>技术创新点</span>
                      </h4>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>提出了基于图神经网络的多模态融合框架，在保持模态特异性的同时实现信息互补</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>开发了自适应注意力机制，能够根据不同类型的甲骨文特征动态调整注意力权重</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-accent" />
                    <span className="font-semibold">自适应学习系统</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {/* 技术特点内容 - 恢复完整 */}
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      我们的系统具备自我学习和适应能力，能够根据新数据不断优化模型性能，适应不同类型的甲骨文材料。
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-accent/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">在线学习机制</h4>
                        <p className="text-xs text-muted-foreground">
                          支持模型在线更新，无需完全重新训练即可整合新数据，保持系统的实时性和准确性。
                        </p>
                      </div>
                      <div className="bg-accent/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">增量训练策略</h4>
                        <p className="text-xs text-muted-foreground">
                          采用特殊的增量训练方法，避免模型在学习新知识时遗忘已掌握的内容，保证知识的连贯性。
                        </p>
                      </div>
                      <div className="bg-accent/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">自适应参数调整</h4>
                        <p className="text-xs text-muted-foreground">
                          系统能够根据输入数据的特点自动调整模型参数，适应不同保存状态和质量的甲骨文材料。
                        </p>
                      </div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-border">
                      <h4 className="font-medium mb-2 text-sm flex items-center gap-1">
                        <Cpu className="h-4 w-4 text-accent" />
                        <span>技术创新点</span>
                      </h4>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>提出了基于元学习的快速适应算法，使模型能够快速适应新类型的甲骨文数据</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>设计了不确定性估计机制，能够自动识别难以识别的样本并主动请求人工标注</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <GitBranch className="h-4 w-4 text-secondary" />
                    <span className="font-semibold">分布式处理架构</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {/* 技术特点内容 - 恢复完整 */}
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      我们采用先进的分布式计算架构，支持大规模甲骨文数据的高效处理和分析，满足学术研究和应用的需求。
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-secondary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">微服务架构</h4>
                        <p className="text-xs text-muted-foreground">
                          系统采用微服务架构，各功能模块独立部署，支持按需扩展，提高系统的灵活性和可靠性。
                        </p>
                      </div>
                      <div className="bg-secondary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">并行计算框架</h4>
                        <p className="text-xs text-muted-foreground">
                          利用分布式计算框架实现模型训练和推理的并行化，大幅提高处理速度和系统吞吐量。
                        </p>
                      </div>
                      <div className="bg-secondary/5 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-sm">弹性伸缩能力</h4>
                        <p className="text-xs text-muted-foreground">
                          系统具备自动弹性伸缩能力，能够根据负载变化自动调整资源分配，保证系统性能的同时节约资源。
                        </p>
                      </div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-border">
                      <h4 className="font-medium mb-2 text-sm flex items-center gap-1">
                        <GitBranch className="h-4 w-4 text-secondary" />
                        <span>技术创新点</span>
                      </h4>
                      <ul className="text-sm space-y-2">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>设计了专门针对甲骨文处理的分布式计算任务调度算法，优化了计算资源的利用效率</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>实现了模型的分布式存储和增量更新机制，支持大规模模型的高效部署和维护</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* 发展路线图 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <CardTitle>技术发展路线图</CardTitle>
              </div>
              <CardDescription>未来三年的技术研发规划</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* 时间线 */}
                <div className="absolute left-0 md:left-1/2 h-full w-0.5 bg-border transform -translate-x-1/2"></div>
                
                {/* 2024年 */}
                <div className="relative z-10 flex flex-col md:flex-row mb-10">
                  <div className="md:w-1/2 md:pr-10 mb-4 md:mb-0 md:text-right">
                    <Badge className="bg-primary/20 text-primary">2024年</Badge>
                    <h3 className="text-lg font-semibold mt-1">高精度识别与解析</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      优化识别算法，将准确率提升至98%以上；完善语义解析系统，支持更复杂的句式和内容理解。
                    </p>
                  </div>
                  <div className="md:w-1/2 md:pl-10 hidden md:block"></div>
                </div>
                
                {/* 2025年 */}
                <div className="relative z-10 flex flex-col md:flex-row mb-10">
                  <div className="md:w-1/2 md:pr-10 hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-10">
                    <Badge className="bg-accent/20 text-accent">2025年</Badge>
                    <h3 className="text-lg font-semibold mt-1">生成式AI应用</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      开发甲骨文生成式AI，支持基于历史规则的甲骨文创作文本生成；构建完整的甲骨文知识问答系统。
                    </p>
                  </div>
                </div>
                
                {/* 2026年 */}
                <div className="relative z-10 flex flex-col md:flex-row">
                  <div className="md:w-1/2 md:pr-10 mb-4 md:mb-0 md:text-right">
                    <Badge className="bg-secondary/20 text-secondary">2026年</Badge>
                    <h3 className="text-lg font-semibold mt-1">智能考古辅助系统</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      融合AR/VR技术，开发智能考古辅助系统，支持实地考古场景的实时文字识别和解读。
                    </p>
                  </div>
                  <div className="md:w-1/2 md:pl-10 hidden md:block"></div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                了解更多技术细节 <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      }
    />
  );
}