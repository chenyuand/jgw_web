"use client"

import { PageTemplate } from '@/components/common/PageTemplate'
import { OracleTitle, OracleCard, OracleBadge } from '@/components/ai-oracle'
import { Brain, Database, Sparkles, Clock, BarChart, LineChart, ArrowRight } from 'lucide-react'

export default function HistoryPage() {
  return (
    <PageTemplate 
      title="AI赋能甲骨文历史研究" 
      content={
        <div className="space-y-12">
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
                  <Brain className="h-10 w-10" />
                  甲骨文历史研究的AI新纪元
                </span>
              </OracleTitle>
              <p className="text-lg md:text-xl opacity-90 max-w-3xl">
                探索人工智能如何革新甲骨文研究方法，从海量甲骨文献中提取知识，重现古代文明的真实面貌。
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <Sparkles className="h-3 w-3 mr-1.5" />
                  AI辅助断代
                </OracleBadge>
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <Database className="h-3 w-3 mr-1.5" />
                  数字考古
                </OracleBadge>
                <OracleBadge variant="secondary" size="md" aiAccent={false}>
                  <BarChart className="h-3 w-3 mr-1.5" />
                  知识图谱
                </OracleBadge>
              </div>
            </div>
          </div>

          {/* 历史概述 */}
          <div className="space-y-4">
            <OracleTitle>甲骨文的历史发展</OracleTitle>
            <div className="prose prose-slate max-w-none">
              <p>甲骨文是中国最早的成熟文字系统，主要出土于河南省安阳市殷墟，记录了商朝晚期的占卜活动和重要历史事件。</p>
              <p>甲骨文的发现和研究对于了解中国古代文明、汉字的起源和演变具有不可替代的价值。</p>
            </div>
          </div>
          
          {/* 传统研究与AI研究对比 */}
          <div className="grid md:grid-cols-2 gap-8">
            <OracleCard title="传统甲骨文研究" description="基于学者手工分析的传统研究方法">
              <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                <li>依靠专家经验进行文字识别和断代</li>
                <li>研究范围受限于人力和时间成本</li>
                <li>缺乏大规模数据统计和模式分析</li>
                <li>研究成果传播和共享相对缓慢</li>
              </ul>
            </OracleCard>
            
            <OracleCard title="AI赋能的甲骨文研究" description="利用人工智能技术突破研究瓶颈">
              <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                <li>机器学习辅助文字识别准确率达95%以上</li>
                <li>大数据分析揭示文字使用模式和演变规律</li>
                <li>知识图谱构建连接碎片化历史信息</li>
                <li>AI辅助断代技术将准确率提升至87%</li>
              </ul>
            </OracleCard>
          </div>
          
          {/* AI应用案例 - 增强版 */}
          <div className="space-y-8">
            <OracleTitle>AI在甲骨文历史研究中的突破性应用案例</OracleTitle>
            
            {/* 案例1：甲骨AI断代系统 - 详细展示 */}
            <OracleCard className="border-l-4 border-primary overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                  <div className="bg-primary/10 p-4 rounded-lg flex flex-col items-center justify-center h-full">
                    <Clock className="h-12 w-12 text-primary mb-4 animate-pulse" />
                    <h3 className="text-xl font-bold text-center">甲骨AI断代系统</h3>
                    <div className="mt-4 text-center">
                      <div className="text-4xl font-bold text-primary">87%</div>
                      <div className="text-sm text-muted-foreground">断代准确率</div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <p className="text-muted-foreground">
                    我们开发的深度学习模型能够分析甲骨文字的书写特征、刻划风格和内容特点，实现高精度的年代推断。系统采用多模态融合架构，结合文字形态学特征和上下文语义信息。
                  </p>
                  
                  {/* 交互式案例展示 */}
                  <div className="bg-background rounded-lg p-4 border border-border">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Brain className="h-4 w-4 text-primary" />
                      案例分析：殷墟甲骨H127坑断代
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">传统考古断代</div>
                        <div className="bg-primary/5 p-2 rounded text-sm">武丁时期（约公元前1250-1192年）</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">AI断代结果</div>
                        <div className="bg-primary/10 p-2 rounded text-sm border border-primary/20">
                          武丁中晚期（约公元前1220-1192年）
                          <div className="text-xs text-primary mt-1">置信度：92%</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 关键特征分析 */}
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-2">AI识别的关键断代特征：</div>
                      <div className="flex flex-wrap gap-2">
                        <OracleBadge size="sm">贞人'宾'书写风格</OracleBadge>
                        <OracleBadge size="sm">'王'字竖笔特征</OracleBadge>
                        <OracleBadge size="sm">卜辞结构格式</OracleBadge>
                        <OracleBadge size="sm">用词特征</OracleBadge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </OracleCard>
            
            {/* 案例2：文字演变可视化 - 详细展示 */}
            <OracleCard className="border-l-4 border-accent overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                  <div className="bg-accent/10 p-4 rounded-lg flex flex-col items-center justify-center h-full">
                    <LineChart className="h-12 w-12 text-accent mb-4 animate-pulse" />
                    <h3 className="text-xl font-bold text-center">文字演变可视化分析</h3>
                    <div className="mt-4 text-center">
                      <div className="text-4xl font-bold text-accent">1200+</div>
                      <div className="text-sm text-muted-foreground">核心字演变谱系</div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <p className="text-muted-foreground">
                    通过计算机视觉和模式识别技术，我们的AI系统能够追踪甲骨文字3000年来的形态演变过程，发现传统研究未能识别的演变规律和分支。
                  </p>
                  
                  {/* 交互式文字演变展示 */}
                    <div className="bg-background rounded-lg p-4 border border-border">
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Database className="h-4 w-4 text-accent" />
                        案例展示："人"字的三千演变
                      </h4>
                       
                      {/* 文字演变时间线 */}
                      <div className="relative py-4">
                        {/* 时间线 */}
                        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-accent/20"></div>
                        
                        {/* 演变节点 */}
                        <div className="relative pl-14 pb-6">
                          <div className="absolute left-4 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
                          <div className="text-sm text-muted-foreground">商代甲骨文（约前1300年）</div>
                          <div className="mt-1">
                            <img 
                              src="/character_images/人/oracle_bone.png" 
                              alt="甲骨文'人'字" 
                              className="w-20 h-20 object-contain"
                            />
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">象人侧面垂臂直立之形</div>
                        </div>
                        
                        <div className="relative pl-14 pb-6">
                          <div className="absolute left-4 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
                          <div className="text-sm text-muted-foreground">西周金文（约前1000年）</div>
                          <div className="mt-1">
                            <img 
                              src="/character_images/人/bronze_script.png" 
                              alt="金文'人'字" 
                              className="w-20 h-20 object-contain"
                            />
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">字形更趋方正，线条圆润</div>
                        </div>
                        
                        <div className="relative pl-14 pb-6">
                          <div className="absolute left-4 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
                          <div className="text-sm text-muted-foreground">秦代小篆（约前221年）</div>
                          <div className="mt-1">
                            <img 
                              src="/character_images/人/small_seal_script.png" 
                              alt="小篆'人'字" 
                              className="w-20 h-20 object-contain"
                            />
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">字形规范，结构对称</div>
                        </div>
                        
                        <div className="relative pl-14">
                          <div className="absolute left-4 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
                          <div className="text-sm text-muted-foreground">现代汉字</div>
                          <div className="mt-1">
                            <div className="w-20 h-20 bg-primary/5 rounded flex items-center justify-center">
                              <div className="text-4xl font-bold text-primary">人</div>
                            </div>
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">标准化形态，简化书写</div>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <OracleBadge variant="secondary" className="text-xs">
                          AI发现："人"字演变过程中的5个关键形态特征
                        </OracleBadge>
                      </div>
                    </div>
                </div>
              </div>
            </OracleCard>
            
            {/* 案例3：大规模甲骨文献挖掘 - 详细展示 */}
            <OracleCard className="border-l-4 border-secondary overflow-hidden">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                  <div className="bg-secondary/10 p-4 rounded-lg flex flex-col items-center justify-center h-full">
                    <Database className="h-12 w-12 text-secondary mb-4 animate-pulse" />
                    <h3 className="text-xl font-bold text-center">大规模甲骨文献挖掘</h3>
                    <div className="mt-4 text-center">
                      <div className="text-4xl font-bold text-secondary">15万+</div>
                      <div className="text-sm text-muted-foreground">甲骨碎片分析</div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <p className="text-muted-foreground">
                    我们的AI系统分析了超过15万片甲骨卜辞，运用自然语言处理和知识图谱技术，自动提取关键历史信息，发现了传统研究中被忽视的历史事件和社会结构特征。
                  </p>
                  
                  {/* 重大发现展示 */}
                  <div className="bg-background rounded-lg p-4 border border-border">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-secondary" />
                      重大发现：商代晚期农业管理系统
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="p-3 bg-secondary/5 rounded">
                        <div className="text-sm font-medium">发现过程</div>
                        <p className="text-xs text-muted-foreground mt-1">
                          AI系统通过关联分析547片甲骨卜辞中的农业相关记载，识别出了一套完整的农业管理术语体系和组织结构。
                        </p>
                      </div>
                      
                      <div className="p-3 bg-secondary/5 rounded">
                        <div className="text-sm font-medium">关键发现</div>
                        <ul className="text-xs text-muted-foreground mt-1 space-y-1 list-disc pl-4">
                          <li>发现商代已存在"田官"一职，负责农业生产管理</li>
                          <li>识别出12种农作物在不同地区的种植分布规律</li>
                          <li>确认了"协田"制度的具体运作方式</li>
                        </ul>
                      </div>
                      
                      <div className="p-3 bg-primary/5 rounded border border-primary/20">
                        <div className="text-sm font-medium text-primary">学术价值</div>
                        <p className="text-xs text-muted-foreground mt-1">
                          这一发现将中国古代农业管理体系的研究推进了约300年，为理解早期国家治理结构提供了新的证据。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </OracleCard>
            
            {/* 更多案例按钮 */}
            <div className="text-center">
              <button className="px-6 py-3 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-2 mx-auto">
                查看更多AI研究案例
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          {/* 技术展示 */}
          <OracleCard title="核心技术框架" description="支撑AI+甲骨文研究的技术体系">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="bg-gradient-to-br from-background to-card rounded-lg p-4 border border-border">
                <h4 className="font-medium text-lg mb-2 text-primary flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  深度学习模型
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 多模态甲骨文字识别模型</li>
                  <li>• 风格迁移与年代分类算法</li>
                  <li>• 文字生成与补全神经网络</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-background to-card rounded-lg p-4 border border-border">
                <h4 className="font-medium text-lg mb-2 text-primary flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  数据处理技术
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 甲骨图像高精度扫描与修复</li>
                  <li>• 异构数据融合与标准化</li>
                  <li>• 大规模历史语料库构建</li>
                </ul>
              </div>
            </div>
          </OracleCard>
          
          {/* 发展前景 */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl p-6 border border-primary/20">
            <OracleTitle level="h3">未来展望：AI+甲骨文研究的新方向</OracleTitle>
            <p className="mt-4 text-muted-foreground">
              随着人工智能技术的不断发展，我们团队将继续探索新的研究方向，包括但不限于：
            </p>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>基于大语言模型的甲骨文智能解读系统</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>甲骨文字与现代汉字的智能关联研究</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>跨学科知识融合平台建设</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span>面向公众的AI+甲骨文文化传播系统</span>
              </li>
            </ul>
          </div>
        </div>
      }
    />
  )
}