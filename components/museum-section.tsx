"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, Volume2, VolumeX, ExternalLink } from "lucide-react"
import { OracleCard } from "@/components/ai-oracle/OracleCard"
import { OracleButton } from "@/components/ai-oracle/OracleButton"
import { OracleTitle } from "@/components/ai-oracle/OracleTitle"
import { useState, useRef } from "react"

const aiGeneratedVideos = [
  {
    id: 1,
    title: "甲骨文演变历程",
    description: "AI生成视频展示甲骨文从商代到现代汉字的演变过程",
    thumbnail: "/h13399.jpg",
    videoUrl: "/ai-generated/h13399.mp4",
    duration: "02:35",
    tags: ["文字演变", "历史进程", "AI生成"]
  },
  {
    id: 2,
    title: "甲骨占卜仪式重现",
    description: "基于甲骨文记载，AI还原商代占卜仪式全过程",
    thumbnail: "/h00005.jpg",
    videoUrl: "/ai-generated/h00005.mp4",
    duration: "03:18",
    tags: ["祭祀文化", "仪式重现", "历史场景"]
  },
  {
    id: 3,
    title: "甲骨文智能解析",
    description: "AI实时分析甲骨文字结构与含义，展示现代技术对古代文字的解读",
    thumbnail: "/h00027.jpg",
    videoUrl: "/ai-generated/h00027.mp4",
    duration: "04:02",
    tags: ["AI技术", "文字解析", "互动展示"]
  }
]

export function MuseumSection() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [isMuted, setIsMuted] = useState<boolean>(false)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const handleVideoClick = (index: number) => {
    if (activeVideo === index) {
      // 暂停当前视频
      if (videoRefs.current[index]) {
        if (isPlaying) {
          videoRefs.current[index].pause()
        } else {
          videoRefs.current[index].play()
        }
        setIsPlaying(!isPlaying)
      }
    } else {
      // 停止之前的视频
      if (activeVideo !== null && videoRefs.current[activeVideo]) {
        videoRefs.current[activeVideo].pause()
      }
      setActiveVideo(index)
      setIsPlaying(true)
      // 延迟播放以确保视频已加载
      setTimeout(() => {
        if (videoRefs.current[index]) {
          videoRefs.current[index].play().then(() => {
            setIsPlaying(true)
          }).catch(err => {
            console.error("视频播放失败:", err)
            setIsPlaying(false)
          })
        }
      }, 100)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (activeVideo !== null && videoRefs.current[activeVideo]) {
      videoRefs.current[activeVideo].muted = !isMuted
    }
  }

  const handleVideoEnded = () => {
    setIsPlaying(false)
  }

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/20 to-primary/5">
      <div className="container mx-auto px-4">
        {/* 标题区域 - 增强AI+甲骨文主题 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">AI文生视频：甲骨文的数字化重生</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            通过先进的AI文生视频技术，我们将古老的甲骨文带入现代数字世界，让传统文化焕发新生机
          </p>
        </div>
        
        {/* 视频展示区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {aiGeneratedVideos.map((video, index) => (
            <OracleCard 
              key={video.id}
              className={`overflow-hidden hover:shadow-xl transition-all duration-500 cursor-pointer border-2 ${activeVideo === index ? 'border-primary ring-2 ring-primary/30' : 'border-transparent hover:border-primary/50'}`}
            >
              <div className="relative aspect-video overflow-hidden bg-black group">
                {/* 视频元素 */}
                <video
                  ref={el => { if (el) videoRefs.current[index] = el; }}
                  src={video.videoUrl}
                  poster={video.thumbnail}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onEnded={handleVideoEnded}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  muted={isMuted}
                  playsInline
                  controls
                />
                
                {/* 视频控制层 - 添加pointer-events:none确保不干扰默认控制条 */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <Button
                    size="icon"
                    className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-none transition-all pointer-events-auto"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleVideoClick(index)
                    }}
                  >
                    {activeVideo === index && isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="h-6 w-6 ml-1" />
                    )}
                  </Button>
                </div>
                
                {/* 视频标签 */}
                <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                  {video.tags.map((tag, tagIndex) => (
                    <div key={tagIndex} className="px-2 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded backdrop-blur-sm">
                      {tag}
                    </div>
                  ))}
                </div>
                
                {/* 时长 */}
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 text-white text-xs font-medium rounded backdrop-blur-sm">
                  {video.duration}
                </div>
              </div>
              
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  {video.title}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 w-7 p-0 ml-auto text-muted-foreground hover:text-primary"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </h3>
                <p className="text-muted-foreground text-sm">{video.description}</p>
              </div>
            </OracleCard>
          ))}
        </div>
        
        {/* 视频全局控制 */}
        <div className="mt-8 flex justify-center">
          <Button
            variant="secondary"
            className="rounded-full px-6 py-2 bg-card/80 backdrop-blur hover:bg-card"
            onClick={toggleMute}
          >
            {isMuted ? (
              <>
                <VolumeX className="mr-2 h-4 w-4" />
                开启声音
              </>
            ) : (
              <>
                <Volume2 className="mr-2 h-4 w-4" />
                静音
              </>
            )}
          </Button>
        </div>
        
        {/* AI视频技术特点 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-primary/5 border border-primary/20 hover:border-primary/40 transition-colors text-center">
            <div className="text-4xl font-bold text-primary mb-2">4K</div>
            <div className="text-muted-foreground">超高清视频质量</div>
          </Card>
          <Card className="p-6 bg-accent/5 border border-accent/20 hover:border-accent/40 transition-colors text-center">
            <div className="text-4xl font-bold text-accent mb-2">85%</div>
            <div className="text-muted-foreground">历史还原准确率</div>
          </Card>
          <Card className="p-6 bg-secondary/5 border border-secondary/20 hover:border-secondary/40 transition-colors text-center">
            <div className="text-4xl font-bold text-secondary mb-2">实时</div>
            <div className="text-muted-foreground">AI生成与渲染</div>
          </Card>
        </div>
      </div>
    </section>
  )
}
