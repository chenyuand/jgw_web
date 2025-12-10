"use client"

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { PageTemplate } from '@/components/common/PageTemplate';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CharacterExplorePage() {
  const params = useParams();
  // 确保字符参数正确解码
  const rawChar = typeof params.char === 'string' ? params.char : '未知字符';
  // 手动解码URL编码的字符
  const character = decodeURIComponent(rawChar);
  const [characterData, setCharacterData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [displayCharacter, setDisplayCharacter] = useState(character);

  useEffect(() => {
    // 确保字符正确显示，处理可能的编码问题
    if (character) {
      setDisplayCharacter(character);
      console.log('当前探索字符:', character);
      console.log('原始URL参数:', rawChar);
    }

    // 直接使用默认数据，不再调用API
    const fetchCharacterData = () => {
      const defaultData = {
        simplified: character,
        pinyin: '根据字形推测',
        explanation: '甲骨文是中国最早的成熟文字系统，主要出土于河南安阳殷墟。该字符由象形演变而来。',
        evolution: [character, character, character]
      };
      
      setCharacterData(defaultData);
      setIsLoading(false);
      console.log('使用默认字符数据');
    };

    fetchCharacterData();
  }, [character, rawChar]);

  return (
    <PageTemplate 
      title={`甲骨文字符探索：${character}`} 
      content={
        <div className="space-y-8">
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">加载中...</p>
            </div>
          ) : characterData ? (
            <div className="space-y-6">
              <Card className="p-6 text-center">
                <div className="text-7xl font-serif mb-4">{displayCharacter}</div>
                <div className="text-4xl mb-2">{characterData.simplified || '未知'}</div>
                <div className="text-xl text-muted-foreground">{characterData.pinyin || '-'}</div>
              </Card>
              
              <Card className="p-6">
                <h3 className="text-lg font-medium mb-3">字符解释</h3>
                <p className="text-muted-foreground leading-relaxed">{characterData.explanation}</p>
              </Card>
              
              <Card className="p-6">
                <h3 className="text-lg font-medium mb-3">字体演变</h3>
                <div className="flex justify-center gap-8 text-4xl font-serif">
                  {characterData.evolution.map((char: string, index: number) => (
                    <div key={index} className="text-center">
                      <div className="mb-2">{char}</div>
                      <div className="text-xs text-muted-foreground">阶段 {index + 1}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">无法加载字符数据</p>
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