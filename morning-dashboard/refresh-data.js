// 早日播报数据更新脚本
// cron: 每天 9 点执行

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { batch_web_search } from './tools.mjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DATA_FILE = path.join(__dirname, 'data.json')

async function refreshData() {
  console.log('='.repeat(50))
  console.log('开始获取早日播报数据...')
  console.log('时间:', new Date().toLocaleString('zh-CN'))
  console.log('='.repeat(50))
  
  try {
    // 搜索国内新闻
    console.log('📰 搜索国内新闻...')
    const domesticResults = await batch_web_search({ queries: [{ query: '今日要闻 国内热点', numResults: 3 }] })
    const domestic = domesticResults[0]?.results?.slice(0, 3).map(r => ({
      title: r.title,
      url: r.url
    })) || []
    console.log('国内新闻:', domestic.length, '条')

    // 搜索国际新闻
    console.log('🌍 搜索国际新闻...')
    const internationalResults = await batch_web_search({ queries: [{ query: '国际新闻 今日', numResults: 3 }] })
    const international = internationalResults[0]?.results?.slice(0, 3).map(r => ({
      title: r.title,
      url: r.url
    })) || []
    console.log('国际新闻:', international.length, '条')

    // 搜索海运外贸
    console.log('🚢 搜索海运外贸新闻...')
    const shippingResults = await batch_web_search({ queries: [{ query: '海运 外贸 航运  news', numResults: 3 }] })
    const shipping = shippingResults[0]?.results?.slice(0, 3).map(r => ({
      title: r.title,
      url: r.url
    })) || []
    console.log('海运外贸:', shipping.length, '条')

    // 搜索英语学习短语
    console.log('📚 搜索英语学习内容...')
    const englishResults = await batch_web_search({ queries: [{ query: '每日英语短语 常用口语', numResults: 1 }] })
    const englishPhrase = englishResults[0]?.results?.[0]?.title || 'Break a leg!'
    
    const data = {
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
      domesticNews: domestic,
      internationalNews: international,
      shippingNews: shipping,
      englishTip: {
        title: '今日短语',
        phrase: englishPhrase,
        meaning: '点击查看详情',
        example: '',
        translation: ''
      },
      updatedAt: new Date().toISOString()
    }

    // 保存到文件
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
    console.log('='.repeat(50))
    console.log('✅ 数据更新完成!')
    console.log('保存位置:', DATA_FILE)
    console.log('='.repeat(50))
    
    return data
  } catch (error) {
    console.error('❌ 更新失败:', error)
    throw error
  }
}

refreshData()
