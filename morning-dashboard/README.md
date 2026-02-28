---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 3045022100c0434cacdfe3da7acb651e51fddc8066ab1ea813eb5de2c6fc88b9dbebf346e50220673bdd70669996ebd2629f3e332b3f8c0702b00f351ab800911f9586e2651da6
    ReservedCode2: 3045022100c2e391405387d1a4a1cb6de10e7aa8e1d63fc26fd00cb6f763232e7e789c0f80022014f6d4d8a94c160885f1a342c5bb95a71fa1a28248b2490a02672203b866acc7
---

# 早日播报 Dashboard

每天9点自动更新的早间播报 Dashboard。

## 部署说明

### 1. 在 Render 上部署后端 API

1. 登录 https://render.com
2. 点击 "New +" → "Web Service"
3. 连接你的 GitHub 仓库
4. 配置：
   - Name: `morning-dashboard-api`
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Free tier 自动选择

### 2. 配置定时刷新（可选）

1. 在 Render 创建 "Cron Job"
2. Schedule: `0 9 * * *` （每天9点）
3. URL: `https://你的-api-url.onrender.com/api/refresh`

### 3. 部署前端 Dashboard

1. 在本地运行 `npm run build`
2. 把 dist 文件夹部署到任意静态托管（Vercel、Netlify 等）
3. 修改 `src/App.tsx` 中的 API 地址为你的后端地址

## API 接口

- `GET /api/data` - 获取数据
- `POST /api/refresh` - 刷新数据
