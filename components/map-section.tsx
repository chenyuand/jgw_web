"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Search, PieChart, Layers, ChevronRight, MapPin } from "lucide-react"

// 甲骨考古遗址数据 - 北斗七星排布版(增大间距)
const archaeologicalSites = [
  { id: 1, label: "甲", top: "15%", left: "15%", name: "殷墟", location: "河南安阳", aiInsight: "殷墟是甲骨文最重要的发现地，出土甲骨约15万片，内容以占卜记录为主，涉及商王室的祭祀、战争、农业等活动。文字风格成熟规范，是研究商代社会的核心资料。" },
  { id: 2, label: "乙", top: "30%", left: "35%", name: "大辛庄", location: "山东济南", aiInsight: "大辛庄遗址出土的甲骨文是殷墟以外最重要的发现，字体风格受殷墟影响但又有地方特色，内容主要记录东方方国的活动，对研究商代的政治版图有重要价值。" },
  { id: 3, label: "丙", top: "50%", left: "50%", name: "周原", location: "陕西岐山", aiInsight: "周原甲骨兼具商周特色，既有商代晚期卜辞，也有西周早期记录。字体细小规整，内容涉及周人与商王朝的关系，为研究商周之际的历史变革提供了关键证据。" },
  { id: 4, label: "丁", top: "70%", left: "60%", name: "小屯", location: "河南安阳", aiInsight: "小屯是殷墟的核心区域，出土了大量甲骨窖藏，尤其是著名的YH127甲骨坑。这里的甲骨文字体标准，记录了从盘庚迁殷到帝辛的完整商代晚期历史。" },
  { id: 5, label: "戊", top: "60%", left: "80%", name: "洹北商城", location: "河南安阳", aiInsight: "洹北商城作为商代中期都城，出土的甲骨数量较少但时代更早，字体较殷墟略显原始，对研究甲骨文的早期发展阶段具有重要意义。" },
  { id: 6, label: "己", top: "40%", left: "85%", name: "藁城台西", location: "河北藁城", aiInsight: "台西遗址出土的甲骨文虽数量不多，但反映了商代北方地区的占卜习俗，字体风格质朴，内容多与当地农业和祭祀活动相关。" },
  { id: 7, label: "庚", top: "20%", left: "75%", name: "济南刘家庄", location: "山东济南", aiInsight: "刘家庄出土的甲骨文属于商代晚期，字体特点介于殷墟与大辛庄之间，内容涉及田猎和祭祀，为研究商代东方文化提供了补充材料。" },
  { id: 8, label: "辛", top: "35%", left: "20%", name: "花园庄东地", location: "河南安阳", aiInsight: "花园庄东地甲骨窖藏出土的卜辞属于非王卜辞，字体较小但结构严谨，内容丰富多样，为研究商代贵族阶层的占卜活动提供了独特视角。" },
]

// 考古技术数据
const archaeologyTechniques = [
  { id: 1, title: "甲骨识别技术", description: "专业技术人员识别甲骨文字符，进行大规模甲骨文献整理", icon: <Search className="h-5 w-5" /> },
  { id: 2, title: "三维数字重建", description: "数字重建技术还原古代遗址和文物的原始形态", icon: <Layers className="h-5 w-5" /> },
  { id: 3, title: "考古数据分析", description: "系统分析考古数据，发现传统研究方法难以察觉的模式", icon: <PieChart className="h-5 w-5" /> }
]

export function MapSection() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(1) // 默认选中"甲"(ID为1)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const selectedSite = activeHotspot ? archaeologicalSites.find(s => s.id === activeHotspot) : null

  // 加载考古热点信息
  const handleHotspotClick = (hotspotId: number, label: string) => {
    setIsAnalyzing(true)
    console.log(`正在加载考古地点${label}(${hotspotId})信息...`)
    
    // 模拟加载延迟
    setTimeout(() => {
      setActiveHotspot(hotspotId)
      console.log(`考古地点${label}的详细信息已加载`)
      setIsAnalyzing(false)
    }, 800)
  }

  const handleMapExploreClick = () => {
    if (selectedSite) {
      console.log(`深入探索: 考古地点${selectedSite.name}`)
      // 实际项目中这里会进行页面跳转或API调用
    }
  }

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/5 to-background">
      <div className="container mx-auto px-4">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            甲骨藏全局总考古介绍
          </h2>
          <p className="text-foreground max-w-2xl mx-auto text-lg">
            探索甲骨文的考古价值，通过专业技术和系统分析，
            为我们揭示了古代文明的新视角。
          </p>
        </div>

        {/* 考古技术展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {archaeologyTechniques.map((technique) => (
            <Card key={technique.id} className="p-6 border border-border/50 hover:border-secondary/30 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-center mb-3 text-primary">
                {technique.icon}
                <h3 className="text-xl font-semibold ml-2">{technique.title}</h3>
              </div>
              <p className="text-foreground">{technique.description}</p>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_500px] gap-12 items-center max-w-6xl mx-auto">
          {/* AI增强的交互式地图 */}
          <Card className="relative aspect-square overflow-hidden border-2 border-border/50 bg-white/5 backdrop-blur-sm">
            <div className="relative w-full h-full">
              <img 
                src="/wuding.png" 
                alt="Oracle Bone Artifact" 
                className="w-full h-full object-cover"
              />
              
              {/* 地图覆盖层 */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-primary/10 mix-blend-overlay"></div>
              
              {/* 考古热点 - AI增强版 */}
              {archaeologicalSites.map((hotspot) => (
                <button
                  key={hotspot.id}
                  onClick={() => handleHotspotClick(hotspot.id, hotspot.label)}
                  style={{ top: hotspot.top, left: hotspot.left }}
                  className={`absolute w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-500 ${  
                    activeHotspot === hotspot.id
                      ? "bg-secondary text-white border-white scale-125 shadow-lg z-20"
                      : "bg-white/70 text-primary border-secondary/50 hover:scale-110 hover:border-secondary hover:bg-white/90 z-10"
                  }`}
                >
                  {hotspot.label}
                  
                  {/* 选中状态下的脉冲动画 */}
                  {activeHotspot === hotspot.id && (
                    <div className="absolute -inset-4 rounded-full bg-secondary/40 animate-ping"></div>
                  )}
                </button>
              ))}
              
              {/* 加载中覆盖层 */}
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
                  <div className="bg-white/90 p-5 rounded-lg shadow-xl flex items-center">
                    <Search className="h-7 w-7 text-secondary animate-pulse mr-3" />
                    <span className="font-medium">正在加载考古数据...</span>
                  </div>
                </div>
              )}
              
              {/* 地图标题 */}
              <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-secondary/90 to-primary/90 text-white text-sm font-medium rounded-lg shadow-lg">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>甲骨考古遗址信息</span>
                </div>
              </div>
            </div>
          </Card>

          {/* AI增强的描述区域 */}
          <div className="space-y-8">
            {/* 主要内容 */}
            <div>
              {selectedSite ? (
                <div className="space-y-6">
                  {/* 选中遗址信息 */}
                  <div className="bg-gradient-to-r from-secondary/10 to-primary/10 p-5 rounded-xl border border-secondary/20">
                    <h3 className="text-2xl font-bold mb-2 text-balance flex items-center">
                      <MapPin className="h-6 w-6 mr-3 text-secondary" />
                      {selectedSite.name}
                    </h3>
                    <p className="text-foreground font-medium">{selectedSite.location}</p>
                  </div>
                  
                  {/* 考古洞察 */}
                  <div className="bg-white/70 backdrop-blur-sm p-5 rounded-xl border border-secondary/30">
                    <h4 className="text-lg font-semibold mb-3 flex items-center text-foreground">
                      <Search className="h-5 w-5 mr-2 text-secondary" />
                      考古研究发现
                    </h4>
                    <p className="text-foreground leading-relaxed italic">
                      {selectedSite.aiInsight}
                    </p>
                  </div>
                  
                  {/* 遗址特色与考古价值 */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold">遗址特色与甲骨文风格</h4>
                    <div className="space-y-3 text-foreground leading-relaxed">
                      {selectedSite && (
                        <>
                          {/* 根据不同遗址显示特定信息 */}
                          {selectedSite.name === "殷墟" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">遗址规模</span>
                                <span>殷墟遗址面积约36平方公里，包括宫殿区、王陵区、手工业作坊区和甲骨窖藏区等，是商代晚期的都城遗址。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">甲骨特点</span>
                                <span>殷墟甲骨数量最多，内容最丰富，字体规范成熟，刻划精美，是甲骨文的标准形态。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">历史价值</span>
                                <span>殷墟甲骨记载了商代晚期273年的历史，是研究商代社会政治、经济、文化的最直接资料。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "大辛庄" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">地理位置</span>
                                <span>大辛庄遗址位于山东省济南市历城区，是商代东方重要的方国遗址，面积约30万平方米。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">文字风格</span>
                                <span>大辛庄甲骨文受殷墟影响但又有明显的地方特色，字体略显粗犷，刻划风格独特。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">研究意义</span>
                                <span>大辛庄甲骨的发现证明了甲骨文不仅限于殷墟地区，为研究商代的文化传播提供了重要证据。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "周原" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">文化背景</span>
                                <span>周原是周人的发祥地，位于陕西省岐山县，是西周早期的重要遗址，面积约15平方公里。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">甲骨特征</span>
                                <span>周原甲骨字体细小规整，最小的仅1-2毫米见方，需要放大才能辨识，显示了高超的刻写技艺。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">特殊价值</span>
                                <span>周原甲骨中有大量关于周文王时期的记载，为研究商周关系和周易起源提供了宝贵资料。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "小屯" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">核心地位</span>
                                <span>小屯是殷墟的中心区域，也是甲骨出土最集中的地方，著名的YH127甲骨坑就位于此。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">甲骨窖藏</span>
                                <span>YH127甲骨坑出土甲骨17,096片，是迄今为止发现的最大甲骨窖藏，大部分甲骨保存完好。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">学术意义</span>
                                <span>小屯甲骨是甲骨文研究的基础资料，郭沫若、董作宾等学者的重要研究都以小屯甲骨为主要材料。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "洹北商城" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">时代特征</span>
                                <span>洹北商城是商代中期的都城遗址，年代早于殷墟，处于郑州商城和殷墟之间，面积约4.7平方公里。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">早期甲骨</span>
                                <span>洹北商城出土的甲骨数量较少，但时代更早，字体较殷墟略显原始，保留了更多早期文字的特征。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">历史脉络</span>
                                <span>洹北商城甲骨为研究甲骨文的起源和发展提供了重要线索，填补了商代中期文字研究的空白。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "藁城台西" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">北方方国</span>
                                <span>藁城台西遗址位于河北省藁城市，是商代北方重要的方国遗址，面积约10万平方米。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">地方特色</span>
                                <span>台西甲骨文字体风格质朴，刻划粗犷，内容多与当地农业生产和祭祀活动相关，反映了北方地区的文化特点。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">区域研究</span>
                                <span>台西甲骨为研究商代北方地区的社会生活和文化交流提供了珍贵资料。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "济南刘家庄" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">遗址概况</span>
                                <span>刘家庄遗址位于山东省济南市，是商代晚期的重要遗址，与大辛庄遗址相距不远。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">文字过渡</span>
                                <span>刘家庄甲骨文字体特点介于殷墟与大辛庄之间，显示了不同文化区域间的文字交流和影响。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">内容特色</span>
                                <span>刘家庄甲骨内容涉及田猎、祭祀等活动，为研究商代东方地区的社会生活提供了补充材料。</span>
                              </p>
                            </>
                          )}
                          {selectedSite.name === "花园庄东地" && (
                            <>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">特殊发现</span>
                                <span>花园庄东地甲骨窖藏于1991年发现，出土甲骨689片，其中刻辞甲骨574片，是殷墟继YH127之后的重要发现。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-primary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">非王卜辞</span>
                                <span>花园庄东地甲骨属于非王卜辞，是商代贵族家族的占卜记录，字体较小但结构严谨。</span>
                              </p>
                              <p className="flex items-start">
                                <span className="bg-secondary/20 text-foreground font-medium px-2 py-0.5 rounded mr-2 mt-0.5">研究突破</span>
                                <span>花园庄东地甲骨的发现使学者对商代占卜制度有了新的认识，证明占卜活动不仅限于王室，贵族阶层也广泛参与。</span>
                              </p>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-10 bg-white/70 backdrop-blur-sm rounded-xl border border-secondary/20">
                  <Search className="h-16 w-16 mx-auto mb-4 text-secondary/40" />
                  <h3 className="text-xl font-semibold mb-2">选择考古地点</h3>
                  <p className="text-foreground">
                    点击地图上的考古热点，查看该地点的甲骨文研究价值和最新发现
                  </p>
                </div>
              )}
            </div>
            
            {/* 探索按钮 */}
            <Button 
              className={`w-full bg-gradient-to-r from-secondary to-primary hover:from-secondary/90 hover:to-primary/90 group transition-all duration-300 shadow-md hover:shadow-lg ${!selectedSite && 'opacity-50 cursor-not-allowed'}`}
              onClick={handleMapExploreClick}
              disabled={!selectedSite}
            >
              <span>{selectedSite ? '深入考古探索' : '请先选择考古地点'}</span>
              <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
