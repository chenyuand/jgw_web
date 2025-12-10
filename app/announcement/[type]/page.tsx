"use client"

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { PageTemplate } from '@/components/common/PageTemplate';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AnnouncementPage() {
  const params = useParams();
  const announcementType = params.type as string || '未知公告';
  const [announcement, setAnnouncement] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 直接使用默认公告数据，不再调用API
    const defaultAnnouncements: Record<string, any> = {
      'ai-breakthrough': {
        title: 'AI+甲骨文重大突破',
        category: '技术创新',
        date: '2024-01-15',
        content: '深度学习甲骨文自动识别与解释系统准确率突破95%！该系统采用最新的Transformer架构，结合多模态学习技术，能够精准识别和解释甲骨文中的复杂字符结构，为甲骨文研究提供了强大的技术支持。'
      },
      'ai-model-open': {
        title: '甲骨文AI模型开源',
        category: '开源项目',
        date: '2024-02-10',
        content: '甲骨文字符生成与风格迁移AI模型正式对外开源！开发者可以通过GitHub获取完整的模型代码和训练数据集，参与到甲骨文数字化保护和传承的伟大事业中来。'
      }
    };
    
    // 根据公告类型获取对应数据，如果不存在则使用默认数据
    setAnnouncement(defaultAnnouncements[announcementType] || {
      title: announcementType,
      category: '公告',
      date: new Date().toISOString().split('T')[0],
      content: '欢迎访问甲骨文数字平台！这里展示了最新的甲骨文研究成果和技术应用。'
    });
    setIsLoading(false);
  }, [announcementType]);

  return (
    <PageTemplate 
      title="公告详情"
      content={
        <div className="space-y-8">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">加载中...</p>
            </div>
          ) : announcement ? (
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-4">{announcement.title}</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span>分类：{announcement.category}</span>
                <span>发布日期：{announcement.date}</span>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-lg leading-relaxed mb-4">{announcement.content}</p>
                <div className="border-t border-border pt-6 mt-6">
                  <p className="text-sm text-muted-foreground">
                    此公告由 Python API 提供支持，用于展示甲骨文平台相关信息
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">无法加载公告数据</p>
            </Card>
          )}
          <div className="text-center">
            <Button 
              variant="ghost" 
              className="text-primary"
              onClick={() => window.history.back()}
            >
              返回上一页
            </Button>
          </div>
        </div>
      }
    />
  );
}