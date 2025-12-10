'use client'

import { useEffect } from 'react'

// 客户端组件，确保页面加载时滚动到顶部
function ScrollToTop() {
  useEffect(() => {
    // 当页面加载或路由变化时，滚动到顶部
    window.scrollTo(0, 0)
  }, [])

  return null
}

export default ScrollToTop