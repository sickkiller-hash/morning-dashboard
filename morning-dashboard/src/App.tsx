import { useState, useEffect } from 'react'
import { 
  Sun, Wind, Droplets, 
  Clock, Coffee,
  Newspaper, MapPin, ThermometerSun, Sparkles, Brain,
  Ship, Globe, BookOpen, ExternalLink, RefreshCw
} from 'lucide-react'

// 类型定义
interface Weather {
  city: string
  temperature: number
  condition: string
  humidity: number
  wind: number
  aqi: string
  forecast: { day: string; high: number; low: number; condition: string }[]
}

interface NewsItem {
  title: string
  url: string
}

interface DashboardData {
  weather: Weather
  domesticNews: NewsItem[]
  internationalNews: NewsItem[]
  shippingNews: NewsItem[]
  updatedAt: string
}

// 预设数据
const defaultData: DashboardData = {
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
  updatedAt: ''
}

const mockQuotes = [
  '今天的努力是明天的收获',
  '保持微笑，好运自然来',
  '每一天都是新的开始'
]

const englishTip = {
  title: '今日短语',
  phrase: 'Break a leg!',
  meaning: '祝你好运！(字面意思是"摔断腿"，是英美常用的祝好运说法)',
  example: 'You have a big interview tomorrow. Break a leg!',
  translation: '明天有个大面试，祝你好运！'
}

const zodiacSign = {
  name: '狮子座',
  symbol: '🦁',
  luckColor: '金色',
  luckNumber: 8,
  today: '事业上有意外惊喜，适合主动出击表达想法。财运不错，可能有额外收入。'
}

const mbtiKnowledge = {
  type: 'INTJ',
  name: '战略家',
  description: '富有想象力和战略性的思考者，善于规划长远目标。',
  tip: '今天的你适合独自思考和规划，不妨抽出时间静心思考。'
}

function App() {
  const [data, setData] = useState<DashboardData>(defaultData)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const [greeting] = useState(() => {
    const hour = new Date().getHours()
    if (hour < 12) return '早上好'
    if (hour < 18) return '下午好'
    return '晚上好'
  })

  const today = new Date().toLocaleDateString('zh-CN', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })

  // 加载数据
  const loadData = async () => {
    setRefreshing(true)
    try {
      // 模拟数据加载
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // 预设数据
      setData({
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
        domesticNews: [
          { title: '国务院部署加快推进行政许可事项网上办理', url: 'https://www.bing.com/search?q=国务院部署加快推进行政许可事项网上办理' },
          { title: '粤港澳大湾区将建设世界级港口群', url: 'https://www.bing.com/search?q=粤港澳大湾区世界级港口群' },
          { title: '新能源汽车保有量突破2000万辆', url: 'https://www.bing.com/search?q=新能源汽车保有量突破2000万辆' },
        ],
        internationalNews: [
          { title: '联合国秘书长呼吁加强全球气候行动', url: 'https://www.bing.com/search?q=联合国秘书长全球气候行动' },
          { title: '欧洲央行维持利率不变', url: 'https://www.bing.com/search?q=欧洲央行利率不变' },
          { title: '日本首相访问东南亚三国', url: 'https://www.bing.com/search?q=日本首相访问东南亚' },
        ],
        shippingNews: [
          { title: '马士基宣布调整亚欧航线运价', url: 'https://www.bing.com/search?q=马士基亚欧航线运价' },
          { title: '美国零售巨头Target公布季度财报', url: 'https://www.bing.com/search?q=Target季度财报' },
          { title: '全球集装箱航运市场运价企稳回升', url: 'https://www.bing.com/search?q=集装箱航运运价' },
        ],
        updatedAt: new Date().toISOString()
      })
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const formatUpdateTime = (isoString: string) => {
    if (!isoString) return ''
    const date = new Date(isoString)
    return date.toLocaleString('zh-CN', { 
      month: 'numeric', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-white text-xl">加载中...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-6 mb-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-1">{greeting}！👋</h1>
              <p className="text-white/80">{today}</p>
              <div className="flex items-center gap-2 mt-2 text-white/60 text-sm">
                <span>📢 早日播报 · 每天9点自动推送</span>
                {data.updatedAt && <span>（更新: {formatUpdateTime(data.updatedAt)}）</span>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={loadData}
                disabled={refreshing}
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-colors disabled:opacity-50"
              >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
                <span className="text-sm">{refreshing ? '刷新中...' : '刷新数据'}</span>
              </button>
              <div className="text-right">
                <div className="flex items-center gap-2 text-white/80">
                  <Clock size={16} />
                  <span>{new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* 本地天气 - 放最前面 */}
          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span className="font-semibold text-lg">{data.weather.city}</span>
              </div>
              <Sun size={48} className="text-yellow-200" />
            </div>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-6xl font-bold">{data.weather.temperature}°</span>
              <span className="text-xl text-white/80">{data.weather.condition}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/20 rounded-xl p-2">
                <Droplets size={16} className="mx-auto mb-1" />
                <p className="text-xs text-white/80">湿度</p>
                <p className="font-semibold text-sm">{data.weather.humidity}%</p>
              </div>
              <div className="bg-white/20 rounded-xl p-2">
                <Wind size={16} className="mx-auto mb-1" />
                <p className="text-xs text-white/80">风速</p>
                <p className="font-semibold text-sm">{data.weather.wind}</p>
              </div>
              <div className="bg-white/20 rounded-xl p-2">
                <ThermometerSun size={16} className="mx-auto mb-1" />
                <p className="text-xs text-white/80">AQI</p>
                <p className="font-semibold text-sm">{data.weather.aqi}</p>
              </div>
            </div>
          </div>

          {/* 深圳天气预报 - 3天 */}
          <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Sun size={24} />
              <h2 className="text-xl font-bold">深圳3日预报</h2>
            </div>
            <div className="space-y-4">
              {data.weather.forecast.map((item, idx) => (
                <div key={idx} className="bg-white/20 rounded-2xl p-4 flex items-center justify-between">
                  <span className="font-semibold">{item.day}</span>
                  <span className="text-sm">{item.condition}</span>
                  <span className="font-bold">{item.high}° / {item.low}°</span>
                </div>
              ))}
            </div>
          </div>

          {/* 国内新闻 */}
          <div className="bg-gradient-to-br from-red-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Newspaper size={24} />
              <h2 className="text-xl font-bold">国内新闻</h2>
            </div>
            <div className="space-y-3">
              {data.domesticNews.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-white/20 rounded-xl p-3 hover:bg-white/30 transition-colors cursor-pointer group"
                >
                  <p className="text-sm font-medium line-clamp-2 group-hover:underline">{item.title}</p>
                  <div className="flex items-center gap-1 text-xs text-white/60 mt-1">
                    <span>查看详情</span>
                    <ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 国际新闻 */}
          <div className="bg-gradient-to-br from-indigo-400 to-purple-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Globe size={24} />
              <h2 className="text-xl font-bold">国际新闻</h2>
            </div>
            <div className="space-y-3">
              {data.internationalNews.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-white/20 rounded-xl p-3 hover:bg-white/30 transition-colors cursor-pointer group"
                >
                  <p className="text-sm font-medium line-clamp-2 group-hover:underline">{item.title}</p>
                  <div className="flex items-center gap-1 text-xs text-white/60 mt-1">
                    <span>查看详情</span>
                    <ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 海运外贸 */}
          <div className="bg-gradient-to-br from-teal-400 to-green-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Ship size={24} />
              <h2 className="text-xl font-bold">海运·外贸</h2>
            </div>
            <div className="space-y-3">
              {data.shippingNews.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-white/20 rounded-xl p-3 hover:bg-white/30 transition-colors cursor-pointer group"
                >
                  <p className="text-sm font-medium line-clamp-2 group-hover:underline">{item.title}</p>
                  <div className="flex items-center gap-1 text-xs text-white/60 mt-1">
                    <span>查看详情</span>
                    <ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* 英语学习小知识 */}
          <div className="bg-gradient-to-br from-purple-400 to-violet-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={24} />
              <h2 className="text-xl font-bold">英语学习</h2>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 mb-3">
              <p className="text-xs text-white/70 mb-1">{englishTip.title}</p>
              <p className="text-2xl font-bold mb-2">{englishTip.phrase}</p>
              <p className="text-sm text-white/90">{englishTip.meaning}</p>
            </div>
            <div className="bg-white/20 rounded-2xl p-3">
              <p className="text-xs text-white/70 mb-1">例句:</p>
              <p className="text-sm italic mb-1">{englishTip.example}</p>
              <p className="text-xs text-white/80">→ {englishTip.translation}</p>
            </div>
          </div>

          {/* 星座 + MBTI */}
          <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <Coffee size={24} />
              <h2 className="text-xl font-bold">每日一言</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {mockQuotes.map((quote, idx) => (
                <span key={idx} className="bg-white/20 px-3 py-1 rounded-full text-xs">
                  ✨ {quote}
                </span>
              ))}
            </div>
            
            {/* 星座运势 */}
            <div className="bg-white/20 rounded-xl p-3 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} />
                <span className="font-semibold text-sm">{zodiacSign.name} {zodiacSign.symbol}</span>
              </div>
              <div className="flex gap-2 mb-1 text-xs">
                <span className="bg-white/20 px-2 py-0.5 rounded-full">幸运{zodiacSign.luckColor}</span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full">数字{zodiacSign.luckNumber}</span>
              </div>
              <p className="text-xs text-white/80">{zodiacSign.today}</p>
            </div>

            {/* MBTI */}
            <div className="bg-white/20 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Brain size={16} />
                <span className="font-semibold text-sm">{mbtiKnowledge.type} {mbtiKnowledge.name}</span>
              </div>
              <p className="text-xs text-white/80">{mbtiKnowledge.tip}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
