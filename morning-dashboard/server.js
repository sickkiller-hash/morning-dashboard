import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// 内存存储数据（Render免费版重启后会重置）
let dashboardData = {
  weather: {
    city: '深圳',
    temperature: 24,
    condition: '晴',
    humidity: 70,
    wind: 15,
    aqi: '良',
    forecast: [
      { day: '今天', high: 24, low: 18, condition: '晴' },
      { day: '明天', high: 25, low: 19, condition: '多云' },
      { day: '后天', high: 23, low: 17, condition: '阴' },
    ]
  },
  domesticNews: [
    { title: '加载中...', url: '' }
  ],
  internationalNews: [
    { title: '加载中...', url: '' }
  ],
  shippingNews: [
    { title: '加载中...', url: '' }
  ],
  englishTip: {
    title: '今日短语',
    phrase: '加载中...',
    meaning: '',
    example: '',
    translation: ''
  },
  updatedAt: ''
}

// API: 获取数据
app.get('/api/data', (req, res) => {
  res.json(dashboardData)
})

// API: 刷新数据（供 cron 调用）
app.post('/api/refresh', async (req, res) => {
  try {
    // 模拟搜索 - 实际需要接入搜索 API
    const newsTemplates = {
      domestic: [
        { title: '国务院部署加快推进行政许可事项网上办理', url: 'https://www.bing.com/search?q=国务院部署加快推进行政许可事项网上办理' },
        { title: '粤港澳大湾区将建设世界级港口群', url: 'https://www.bing.com/search?q=粤港澳大湾区世界级港口群' },
        { title: '新能源汽车保有量突破2000万辆', url: 'https://www.bing.com/search?q=新能源汽车保有量突破2000万辆' },
      ],
      international: [
        { title: '联合国秘书长呼吁加强全球气候行动', url: 'https://www.bing.com/search?q=联合国秘书长全球气候行动' },
        { title: '欧洲央行维持利率不变', url: 'https://www.bing.com/search?q=欧洲央行利率不变' },
        { title: '日本首相访问东南亚三国', url: 'https://www.bing.com/search?q=日本首相访问东南亚' },
      ],
      shipping: [
        { title: '马士基宣布调整亚欧航线运价', url: 'https://www.bing.com/search?q=马士基亚欧航线运价' },
        { title: '美国零售巨头Target公布季度财报', url: 'https://www.bing.com/search?q=Target季度财报' },
        { title: '全球集装箱航运市场运价企稳回升', url: 'https://www.bing.com/search?q=集装箱航运运价' },
      ]
    }

    dashboardData = {
      weather: {
        city: '深圳',
        temperature: Math.floor(Math.random() * 8) + 20,
        condition: ['晴', '多云', '阴', '小雨'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 30) + 50,
        wind: Math.floor(Math.random() * 15) + 5,
        aqi: ['优', '良'][Math.floor(Math.random() * 2)],
        forecast: [
          { day: '今天', high: Math.floor(Math.random() * 5) + 22, low: Math.floor(Math.random() * 5) + 16, condition: '晴' },
          { day: '明天', high: Math.floor(Math.random() * 5) + 23, low: Math.floor(Math.random() * 5) + 17, condition: '多云' },
          { day: '后天', high: Math.floor(Math.random() * 5) + 21, low: Math.floor(Math.random() * 5) + 15, condition: '阴' },
        ]
      },
      domesticNews: newsTemplates.domestic,
      internationalNews: newsTemplates.international,
      shippingNews: newsTemplates.shipping,
      englishTip: {
        title: '今日短语',
        phrase: 'Break a leg!',
        meaning: '祝你好运！',
        example: 'Break a leg!',
        translation: '祝你好运！'
      },
      updatedAt: new Date().toISOString()
    }

    console.log('数据已更新:', dashboardData.updatedAt)
    res.json({ success: true, data: dashboardData })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API服务运行在端口 ${PORT}`)
})
