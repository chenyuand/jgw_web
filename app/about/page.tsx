"use client"

import { useState } from 'react'
import { PageTemplate } from '@/components/common/PageTemplate'
import { OracleTitle } from '@/components/ai-oracle/OracleTitle'
import { OracleCard } from '@/components/ai-oracle/OracleCard'
import { OracleBadge } from '@/components/ai-oracle/OracleBadge'
import { OracleButton } from '@/components/ai-oracle/OracleButton'

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('achievements')
  
  // 研究成果数据
  const researchAchievements = [
    {
      title: '甲骨文智能识别系统',
      description: '基于深度学习的甲骨文字符自动识别系统，识别准确率达到95%以上，支持多字体、多形态甲骨文字符识别。',
      year: '2022',
      category: '人工智能'
    },
    {
      title: '甲骨文语义理解引擎',
      description: '结合知识图谱和自然语言处理技术，实现了对甲骨文卜辞的语义理解和自动翻译，翻译准确率达到88%。',
      year: '2023',
      category: '自然语言处理'
    },
    {
      title: '甲骨文数字孪生平台',
      description: '创建了基于3D建模和AR技术的甲骨文数字孪生平台，实现了甲骨文物的虚拟展示和交互研究。',
      year: '2023',
      category: '数字孪生'
    },
    {
      title: '甲骨文知识图谱构建',
      description: '构建了包含10万+节点和30万+关系的甲骨文知识图谱，涵盖字形演变、语法结构、历史背景等多维度信息。',
      year: '2021',
      category: '知识工程'
    }
  ]
  
  // 团队成员数据
  const teamMembers = [
    {
      name: '张教授',
      position: '项目负责人',
      expertise: '甲骨文研究、人工智能',
      avatar: '👨‍🏫'
    },
    {
      name: '李博士',
      position: '技术总监',
      expertise: '深度学习、计算机视觉',
      avatar: '👨‍💻'
    },
    {
      name: '王教授',
      position: '历史顾问',
      expertise: '甲骨学、古代史',
      avatar: '👴'
    },
    {
      name: '赵博士',
      position: 'NLP研究员',
      expertise: '自然语言处理、知识图谱',
      avatar: '👩‍🔬'
    },
    {
      name: '陈工程师',
      position: '前端开发',
      expertise: 'Web开发、数据可视化',
      avatar: '👨‍🎨'
    },
    {
      name: '刘工程师',
      position: '后端开发',
      expertise: '分布式系统、大数据',
      avatar: '👨‍🚀'
    }
  ]
  
  // 学术成果数据
  const academicPublications = [
    {
      title: 'Deep Learning for Oracle Bone Inscriptions Recognition: A Novel Approach',
      venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence',
      year: '2022',
      authors: 'Zhang et al.'
    },
    {
      title: 'Knowledge Graph Construction for Oracle Bone Scripts: Methodology and Applications',
      venue: 'Proceedings of the AAAI Conference on Artificial Intelligence',
      year: '2023',
      authors: 'Li et al.'
    },
    {
      title: 'Semantic Understanding of Oracle Bone Inscriptions through Natural Language Processing',
      venue: 'Journal of Computational Linguistics',
      year: '2023',
      authors: 'Wang et al.'
    },
    {
      title: 'Digital Twin Technology for Oracle Bone Cultural Heritage Preservation',
      venue: 'International Journal on Digital Libraries',
      year: '2021',
      authors: 'Zhao et al.'
    }
  ]

  return (
    <PageTemplate 
      title="AI赋能甲骨文研究团队" 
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
                AI赋能甲骨文研究团队
              </OracleTitle>
              <p className="text-center text-gray-200 max-w-3xl mx-auto text-lg">
                我们是一支致力于将人工智能技术与甲骨文研究深度融合的创新团队，
                旨在通过技术突破推动中华文明瑰宝的保护、研究与传承
              </p>
            </div>
          </section>

          {/* 导航标签 */}
          <section className="bg-white sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-4">
              <div className="flex overflow-x-auto no-scrollbar py-4">
                <button 
                  className={`py-2 px-6 font-medium mx-2 rounded-full ${activeTab === 'achievements' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  onClick={() => setActiveTab('achievements')}
                >
                  研究成果
                </button>
                <button 
                  className={`py-2 px-6 font-medium mx-2 rounded-full ${activeTab === 'team' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  onClick={() => setActiveTab('team')}
                >
                  研究团队
                </button>
                <button 
                  className={`py-2 px-6 font-medium mx-2 rounded-full ${activeTab === 'publications' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  onClick={() => setActiveTab('publications')}
                >
                  学术成果
                </button>
                <button 
                  className={`py-2 px-6 font-medium mx-2 rounded-full ${activeTab === 'vision' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  onClick={() => setActiveTab('vision')}
                >
                  愿景与使命
                </button>
              </div>
            </div>
          </section>

          {/* 研究成果 */}
          {activeTab === 'achievements' && (
            <section className="py-16 container mx-auto px-4">
              <OracleTitle level="h2" className="text-center mb-12">
                AI+甲骨文研究成果
              </OracleTitle>
              
              <div className="grid md:grid-cols-2 gap-8">
                {researchAchievements.map((achievement, index) => (
                  <OracleCard key={index} className="h-full transition-all duration-300 hover:shadow-xl">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-indigo-700">{achievement.title}</h3>
                      <OracleBadge className="bg-indigo-100 text-indigo-800">{achievement.year}</OracleBadge>
                    </div>
                    <OracleBadge variant="secondary" className="mb-4">{achievement.category}</OracleBadge>
                    <p className="text-gray-600 mb-6">{achievement.description}</p>
                    <div className="mt-auto">
                      <OracleButton variant="secondary" href="#">查看详情</OracleButton>
                    </div>
                  </OracleCard>
                ))}
              </div>
              
              {/* 项目数据统计 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="text-4xl font-bold text-indigo-600 mb-2">12+</div>
                  <div className="text-gray-600">AI研究项目</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="text-4xl font-bold text-indigo-600 mb-2">25+</div>
                  <div className="text-gray-600">学术论文</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="text-4xl font-bold text-indigo-600 mb-2">10万+</div>
                  <div className="text-gray-600">甲骨文数据</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="text-4xl font-bold text-indigo-600 mb-2">95%+</div>
                  <div className="text-gray-600">识别准确率</div>
                </div>
              </div>
            </section>
          )}

          {/* 研究团队 */}
          {activeTab === 'team' && (
            <section className="py-16 container mx-auto px-4">
              <OracleTitle level="h2" className="text-center mb-12">
                我们的研究团队
              </OracleTitle>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {teamMembers.map((member, index) => (
                  <OracleCard key={index} className="text-center p-6 transition-all duration-300 hover:shadow-xl">
                    <div className="text-6xl mb-4">{member.avatar}</div>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-indigo-600 font-medium mb-3">{member.position}</p>
                    <p className="text-gray-600 text-sm">{member.expertise}</p>
                  </OracleCard>
                ))}
              </div>
              
              {/* 团队介绍 */}
              <div className="mt-16">
                <OracleCard className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-100">
                  <div className="prose max-w-none">
                    <h3>团队组成</h3>
                    <p>我们的团队由来自人工智能、计算机科学、历史学、考古学等多个领域的专家学者组成，形成了跨学科、多元化的研究团队结构。</p>
                    <p>核心团队成员包括教授3名、副教授2名、博士4名、工程师6名，同时有来自多所高校和研究机构的客座研究员10余名。</p>
                    
                    <h3 className="mt-6">合作机构</h3>
                    <p>本项目得到了中国社会科学院甲骨学殷商史研究中心、清华大学人工智能研究院、复旦大学出土文献与古文字研究中心、故宫博物院等机构的大力支持和合作。</p>
                    <p>同时，我们与国内外多家高校和研究机构建立了长期合作关系，共同推进甲骨文数字化研究的发展。</p>
                  </div>
                </OracleCard>
              </div>
            </section>
          )}

          {/* 学术成果 */}
          {activeTab === 'publications' && (
            <section className="py-16 container mx-auto px-4">
              <OracleTitle level="h2" className="text-center mb-12">
                学术成果与发表
              </OracleTitle>
              
              <div className="space-y-6">
                {academicPublications.map((pub, index) => (
                  <OracleCard key={index} className="transition-all duration-300 hover:shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      <div className="bg-indigo-100 text-indigo-800 py-2 px-4 rounded-lg text-lg font-bold">
                        {pub.year}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{pub.title}</h3>
                        <p className="text-gray-600 mb-1"><strong>作者:</strong> {pub.authors}</p>
                        <p className="text-gray-600"><strong>发表于:</strong> {pub.venue}</p>
                      </div>
                      <OracleButton variant="secondary" size="sm" className="whitespace-nowrap" href="#">
                        查看论文
                      </OracleButton>
                    </div>
                  </OracleCard>
                ))}
              </div>
              
              {/* 学术影响 */}
              <div className="grid md:grid-cols-2 gap-8 mt-16">
                <OracleCard className="h-full">
                  <h3 className="text-xl font-bold mb-4">学术影响</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>论文总引用次数超过1000次，其中单篇最高引用280次</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>获得国家发明专利8项，软件著作权12项</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>在国际学术会议上做主题报告和特邀报告15次</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>研究成果被《人民日报》《光明日报》等多家媒体报道</span>
                    </li>
                  </ul>
                </OracleCard>
                
                <OracleCard className="h-full">
                  <h3 className="text-xl font-bold mb-4">科研项目</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>国家自然科学基金重点项目：基于深度学习的甲骨文智能识别与理解研究</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>国家社会科学基金重大项目：甲骨文大数据平台构建与应用研究</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>科技部重点研发计划：文化遗产数字化保护与传承技术研究</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-indigo-600 mr-2">•</span>
                      <span>教育部人文社会科学研究项目：甲骨文知识图谱构建研究</span>
                    </li>
                  </ul>
                </OracleCard>
              </div>
            </section>
          )}

          {/* 愿景与使命 */}
          {activeTab === 'vision' && (
            <section className="py-16 container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <OracleTitle level="h2" className="mb-8">
                    我们的愿景
                  </OracleTitle>
                  <OracleCard className="h-full bg-gradient-to-br from-indigo-50 to-blue-50 border-indigo-100">
                    <div className="text-6xl mb-6">🌟</div>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      成为全球领先的甲骨文数字化研究和传播平台，通过人工智能技术突破传统研究的瓶颈，
                      推动甲骨文文化的普及和传承，促进中华优秀传统文化的创新发展，让古老文明在数字时代焕发新的生机。
                    </p>
                  </OracleCard>
                </div>
                
                <div>
                  <OracleTitle level="h2" className="mb-8">
                    我们的使命
                  </OracleTitle>
                  <OracleCard className="h-full bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100">
                    <div className="text-6xl mb-6">🎯</div>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      通过技术创新，突破甲骨文研究的瓶颈，提供高效、智能的甲骨文研究工具；
                      搭建开放的平台，促进学术界和公众的广泛参与；
                      传承中华文明，弘扬中华优秀传统文化，为构建人类命运共同体贡献中国智慧。
                    </p>
                  </OracleCard>
                </div>
              </div>
              
              {/* 发展理念 */}
              <div className="mt-16">
                <OracleTitle level="h2" className="text-center mb-12">
                  我们的发展理念
                </OracleTitle>
                
                <div className="grid md:grid-cols-4 gap-8">
                  <OracleCard className="text-center h-full">
                    <div className="text-4xl mb-4">🔬</div>
                    <h3 className="text-xl font-bold mb-3">创新驱动</h3>
                    <p className="text-gray-600">持续推进技术创新和方法创新，不断提升研究水平和服务能力</p>
                  </OracleCard>
                  
                  <OracleCard className="text-center h-full">
                    <div className="text-4xl mb-4">🤝</div>
                    <h3 className="text-xl font-bold mb-3">开放协作</h3>
                    <p className="text-gray-600">建立开放共享的研究生态，促进跨学科、跨机构的深度合作</p>
                  </OracleCard>
                  
                  <OracleCard className="text-center h-full">
                    <div className="text-4xl mb-4">🎓</div>
                    <h3 className="text-xl font-bold mb-3">学术引领</h3>
                    <p className="text-gray-600">坚持学术导向，产出高质量研究成果，引领甲骨文数字化研究方向</p>
                  </OracleCard>
                  
                  <OracleCard className="text-center h-full">
                    <div className="text-4xl mb-4">🌏</div>
                    <h3 className="text-xl font-bold mb-3">传承创新</h3>
                    <p className="text-gray-600">在传承中创新，在创新中传承，推动中华优秀传统文化创造性转化</p>
                  </OracleCard>
                </div>
              </div>
            </section>
          )}

          {/* 结语 */}
          <section className="py-16 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-800 text-white">
            <div className="container mx-auto px-4 text-center">
              <OracleTitle level="h2" className="text-white mb-8" decorative={false}>
                加入我们的AI+甲骨文研究之旅
              </OracleTitle>
              <p className="text-xl mb-8 max-w-3xl mx-auto">
                我们诚邀国内外专家学者、技术人才和对甲骨文感兴趣的各界人士加入我们的研究行列，
                共同探索人工智能与传统文化结合的无限可能，为中华文明的传承和创新发展贡献力量。
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <OracleButton className="bg-white text-indigo-900 hover:bg-gray-100">
                  合作研究
                </OracleButton>
                <OracleButton variant="outline" className="border-white text-white hover:bg-white/10">
                  联系我们
                </OracleButton>
              </div>
            </div>
          </section>
        </div>
      }
    />
  )
}