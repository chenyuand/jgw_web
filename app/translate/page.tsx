'use client'

import { useState, useRef } from "react"
import { PageTemplate } from "@/components/common/PageTemplate"
import { OracleTitle } from "@/components/ai-oracle/OracleTitle"
import { OracleCard } from "@/components/ai-oracle/OracleCard"
import { OracleBadge } from "@/components/ai-oracle/OracleBadge"
import { OracleButton } from "@/components/ai-oracle/OracleButton"
import { Button } from "@/components/ui/button"

export default function TranslatePage() {
  // 翻译状态管理
  const [oracleText, setOracleText] = useState('')
  const [translationResult, setTranslationResult] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState('text')
  const [activeTab, setActiveTab] = useState('features')
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  // 模拟翻译过程
  const handleTranslate = async () => {
    if (!oracleText.trim()) return
    
    setIsTranslating(true)
    setTranslationResult('')
    
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // 模拟翻译结果（实际应用中应调用真实的AI翻译API）
    let result = ''
    if (oracleText.includes('日') || oracleText.includes('月') || oracleText.includes('星')) {
      result = '这是一组描述天象的甲骨文字，记录了古人对自然现象的观察和记录。'
    } else if (oracleText.includes('年') || oracleText.includes('岁') || oracleText.includes('祭')) {
      result = '这是一条关于祭祀活动的卜辞，反映了古代的宗教仪式和时间观念。'
    } else {
      result = '我们的AI翻译系统识别出这段甲骨文表达了古代社会生活的某个方面，涉及到当时人们的日常活动或重要事件。'
    }
    
    setTranslationResult(result)
    setIsTranslating(false)
  }
  
  // 处理文件上传
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // 模拟文件处理过程
      setIsTranslating(true)
      setTimeout(() => {
        setOracleText('检测到甲骨文字图像')
        setTranslationResult('AI图像识别系统成功识别出图像中的甲骨文字，并完成初步翻译。这是一个关于农业丰收的卜辞，记录了当时的农业活动和祈愿。')
        setIsTranslating(false)
      }, 2000)
    }
  }
  
  // 翻译案例数据
  const translationExamples = [
    {
      oracle: '癸巳卜，贞：今日雨？',
      translation: '在癸巳这一天进行占卜，问：今天会下雨吗？',
      explanation: '这是一条典型的气象占卜卜辞，反映了古人对农业生产的关注。'
    },
    {
      oracle: '王大令众人曰协田',
      translation: '商王命令众人一起进行农业耕作。',
      explanation: '记录了商代的集体农业生产活动，体现了当时的社会生产组织形式。'
    },
    {
      oracle: '丁酉卜，宾贞：王往于田，亡灾？',
      translation: '在丁酉这一天占卜，由名叫宾的贞人主持，问：商王去田猎，会没有灾祸吗？',
      explanation: '反映了商代贵族的田猎活动，兼具军事训练和娱乐性质。'
    }
  ]

  return (
    <PageTemplate 
      title="AI赋能甲骨文翻译" 
      content={
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
          {/* 英雄区域 */}
          <section className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-800 py-20">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgb3BhY2l0eT0iMC40Ii8+PC9zdmc+')]"></div>
            </div>
            <div className="container mx-auto px-4 relative z-10">
              <OracleTitle 
                level="h1" 
                className="text-center text-white mb-6"
                decorative={false}
              >
                AI赋能甲骨文翻译
              </OracleTitle>
              <p className="text-center text-gray-200 max-w-3xl mx-auto text-lg">
                借助人工智能技术，突破千年时空限制，探索甲骨文背后的历史奥秘和文化底蕴
              </p>
            </div>
          </section>

          {/* 翻译界面 */}
          <section className="py-16 container mx-auto px-4">
            <OracleCard className="p-8 bg-white rounded-xl shadow-xl">
              <div className="grid md:grid-cols-12 gap-8">
                {/* 左侧：输入区域 */}
                <div className="md:col-span-6">
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                    <span className="bg-indigo-100 text-indigo-800 p-2 rounded-lg mr-3">📝</span>
                    输入甲骨文字
                  </h3>
                  
                  {/* 输入方式切换 */}
                  <div className="flex mb-4 border-b">
                    <button 
                      className={`py-2 px-4 font-medium ${selectedMethod === 'text' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                      onClick={() => setSelectedMethod('text')}
                    >
                      文本输入
                    </button>
                    <button 
                      className={`py-2 px-4 font-medium ${selectedMethod === 'image' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                      onClick={() => setSelectedMethod('image')}
                    >
                      图像识别
                    </button>
                  </div>
                  
                  {/* 输入区域 */}
                  {selectedMethod === 'text' ? (
                    <div>
                      <textarea 
                        className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200"
                        placeholder="请输入甲骨文字或描述..."
                        value={oracleText}
                        onChange={(e) => setOracleText(e.target.value)}
                      />
                      <div className="mt-4 flex gap-2">
                        <button onClick={() => setOracleText(prev => prev + '日')} className="p-1.5 rounded-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors">日</button>
                        <button onClick={() => setOracleText(prev => prev + '月')} className="p-1.5 rounded-full bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors">月</button>
                        <button onClick={() => setOracleText(prev => prev + '星')} className="p-1.5 rounded-full bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors">星</button>
                        <button onClick={() => setOracleText(prev => prev + '年')} className="p-1.5 rounded-full bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors">年</button>
                        <button onClick={() => setOracleText(prev => prev + '岁')} className="p-1.5 rounded-full bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors">岁</button>
                        <button onClick={() => setOracleText(prev => prev + '祭')} className="p-1.5 rounded-full bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 transition-colors">祭</button>
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-500 transition duration-200 cursor-pointer bg-gray-50"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        className="hidden"
                        onChange={handleFileUpload}
                      />
                      <div className="text-gray-500 text-4xl mb-2">📷</div>
                      <p className="text-gray-600">点击上传甲骨文字图像</p>
                      <p className="text-gray-400 text-sm mt-1">支持JPG、PNG等格式</p>
                    </div>
                  )}
                  
                  <button 
                    className="mt-6 w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-md hover:shadow-lg font-medium transition-all duration-200 relative overflow-hidden group h-10 px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleTranslate}
                    disabled={isTranslating || (selectedMethod === 'text' && !oracleText.trim())}
                  >
                    {isTranslating ? 'AI翻译中...' : '开始AI翻译'}
                  </button>
                </div>
                
                {/* 右侧：翻译结果 */}
                <div className="md:col-span-6">
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                    <span className="bg-green-100 text-green-800 p-2 rounded-lg mr-3">🧠</span>
                    翻译结果
                  </h3>
                  
                  <div className="relative">
                    <div className={`min-h-[200px] p-6 border border-gray-300 rounded-lg bg-gray-50 transition-all duration-300 ${translationResult ? 'border-green-500 bg-green-50' : ''}`}>
                      {isTranslating ? (
                        <div className="flex justify-center items-center h-full">
                          <div className="flex flex-col items-center">
                            <div className="w-12 h-12 border-4 border-t-indigo-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-gray-600">AI正在分析并翻译甲骨文字...</p>
                          </div>
                        </div>
                      ) : translationResult ? (
                        <div>
                          <h4 className="text-lg font-semibold text-green-700 mb-2">AI翻译结果</h4>
                          <p className="text-gray-800 leading-relaxed">{translationResult}</p>
                          <div className="mt-4 pt-4 border-t border-green-200">
                            <h5 className="font-medium text-green-800 mb-1">AI翻译置信度</h5>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                            </div>
                            <p className="text-right text-sm text-gray-500 mt-1">85%</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                          <div className="text-4xl mb-4">🔮</div>
                          <p>输入甲骨文字并点击翻译按钮，AI将为您呈现解读结果</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </OracleCard>
          </section>

          {/* 功能与技术介绍 */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <OracleTitle level="h2" className="text-center mb-12">
                AI甲骨文翻译技术详解
              </OracleTitle>
              
              <div className="flex border-b mb-8">
                <button 
                  className={`py-3 px-6 font-medium ${activeTab === 'features' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                  onClick={() => setActiveTab('features')}
                >
                  核心功能
                </button>
                <button 
                  className={`py-3 px-6 font-medium ${activeTab === 'technology' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                  onClick={() => setActiveTab('technology')}
                >
                  技术原理
                </button>
                <button 
                  className={`py-3 px-6 font-medium ${activeTab === 'accuracy' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                  onClick={() => setActiveTab('accuracy')}
                >
                  翻译精度
                </button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {activeTab === 'features' && (
                  <>
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-indigo-100 text-indigo-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">智能识别</h3>
                          <p className="text-gray-600">基于深度学习的甲骨文字识别系统，能够自动识别甲骨文图像中的文字特征，实现高精度识别。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-green-100 text-green-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">语义解析</h3>
                          <p className="text-gray-600">利用自然语言处理技术，深入分析甲骨文的语义结构，理解古代卜辞的语法规则和表达习惯。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">知识融合</h3>
                          <p className="text-gray-600">结合历史学、考古学知识图谱，将甲骨文字放在历史语境中进行解读，提供更准确的文化内涵阐释。</p>
                        </div>
                      </div>
                    </OracleCard>
                  </>
                )}
                
                {activeTab === 'technology' && (
                  <>
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-blue-100 text-blue-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">深度学习模型</h3>
                          <p className="text-gray-600">采用卷积神经网络(CNN)和循环神经网络(RNN)的混合架构，针对甲骨文的特殊性进行了专门优化。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-orange-100 text-orange-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">迁移学习</h3>
                          <p className="text-gray-600">通过在大规模现代汉字数据集上预训练，然后在有限的甲骨文数据上微调，解决甲骨文训练数据不足的问题。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-teal-100 text-teal-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">多模态融合</h3>
                          <p className="text-gray-600">整合图像识别、文本分析和知识图谱等多种模态信息，构建更全面的甲骨文理解系统。</p>
                        </div>
                      </div>
                    </OracleCard>
                  </>
                )}
                
                {activeTab === 'accuracy' && (
                  <>
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-red-100 text-red-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">识别准确率</h3>
                          <p className="text-gray-600">常见甲骨文字识别准确率达到95%以上，生僻字识别准确率达到80%，处于行业领先水平。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">语义理解</h3>
                          <p className="text-gray-600">对常见卜辞类型的语义理解准确率达到88%，能够正确把握古代占卜记录的核心内容和意图。</p>
                        </div>
                      </div>
                    </OracleCard>
                    
                    <OracleCard className="h-full">
                      <div className="flex items-start">
                        <div className="bg-indigo-100 text-indigo-600 p-3 rounded-full mr-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">持续优化</h3>
                          <p className="text-gray-600">系统采用在线学习机制，随着使用量增加和新数据输入，翻译准确率将不断提升和优化。</p>
                        </div>
                      </div>
                    </OracleCard>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* 翻译案例展示 */}
          <section className="py-16 container mx-auto px-4">
            <OracleTitle level="h2" className="text-center mb-12">
              翻译案例展示
            </OracleTitle>
            
            <div className="grid md:grid-cols-3 gap-8">
              {translationExamples.map((example, index) => (
                    <OracleCard key={index} className="h-full transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1 cursor-pointer">
                      <div className="relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                        <h3 className="text-xl font-bold mb-4 text-indigo-700 flex items-center">
                          <span className="bg-indigo-100 text-indigo-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">{index + 1}</span>
                          案例 {index + 1}
                        </h3>
                        <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200 transition-all duration-200 hover:bg-gray-100">
                          <h4 className="font-medium text-gray-700 mb-2 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            甲骨原文
                          </h4>
                          <p className="text-gray-800 text-lg font-semibold">{example.oracle}</p>
                        </div>
                        <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200 transition-all duration-200 hover:bg-green-100">
                          <h4 className="font-medium text-green-700 mb-2 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            AI翻译
                          </h4>
                          <p className="text-gray-800">{example.translation}</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 transition-all duration-200 hover:bg-blue-100">
                          <h4 className="font-medium text-blue-700 mb-2 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            文化背景
                          </h4>
                          <p className="text-gray-800">{example.explanation}</p>
                        </div>
                        <div className="mt-4 text-center">
                          <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors">
                            使用此案例进行翻译 →
                          </button>
                        </div>
                      </div>
                    </OracleCard>
                  ))}
            </div>
          </section>

          {/* 结语和邀请 */}
          <section className="py-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-800 text-white">
            <div className="container mx-auto px-4 text-center">
              <OracleTitle level="h2" className="text-white mb-8" decorative={false}>
                开启AI甲骨文探索之旅
              </OracleTitle>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                我们的AI甲骨文翻译技术正在不断进步，期待与您一起探索中华文明的瑰宝，
                共同推进甲骨文研究的数字化、智能化发展。
              </p>
              <Button className="bg-white text-indigo-900 hover:bg-gray-100">
                探索更多AI+甲骨文研究
              </Button>
            </div>
          </section>
        </div>
      }
    />
  )
}