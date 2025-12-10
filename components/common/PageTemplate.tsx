"use client"

import { Header } from '../header';
import { Footer } from '../footer';
import { Card } from '@/components/ui/card';

export interface PageTemplateProps {
  title: string;
  content: React.ReactNode;
}

export function PageTemplate({ title, content }: PageTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-4">{title}</h1>
        </div>
        
        <Card className="p-8 max-w-6xl mx-auto">
          {content}
        </Card>
      </main>
      
      <Footer />
    </div>
  );
}