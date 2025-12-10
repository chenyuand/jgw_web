"use client"

import { PageTemplate } from '@/components/common/PageTemplate';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function SearchResultsPage() {
  return (
    <PageTemplate 
      title="搜索结果" 
      content={
        <div className="space-y-8">
          <div className="flex items-center justify-center mb-8">
            <Search className="h-12 w-12 text-primary/50 mb-4"></Search>
            <Card className="p-4 w-full max-w-md">
              <p className="text-center text-muted-foreground">
                Python API 搜索功能占位页面
              </p>
            </Card>
          </div>
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              此页面由 Python API 提供支持，用于显示搜索结果
            </p>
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