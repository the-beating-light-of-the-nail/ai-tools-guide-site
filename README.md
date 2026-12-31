# ai-tools-guide-site · AI 资源集

线上地址：**https://www.aiworkagent.org**

按任务整理 AI 工具、教程、Skills、工作流和领域专题。保留原有办公工作台教程：**WorkBuddy**（腾讯）、**TraeWork**（字节）、**QoderWork**（阿里）、**豆包工作**（字节）。

基于 VitePress 构建，四板块各自独立侧边栏，均按「上手 → 扩展 → 案例 → 进阶 → 速查」五组组织：

| 板块 | 路径 | 内容来源 |
| --- | --- | --- |
| WorkBuddy | `/workbuddy/` | 改编自 [WorkBuddyGuide 蓝皮书](https://github.com/AlephAITech/WorkBuddyGuide)（MIT），精选 21 篇 |
| TraeWork | `/traework/` | 本站原创，依据 [docs.trae.cn](https://docs.trae.cn/) 官方文档核对撰写，共 18 篇 |
| QoderWork | `/qoderwork/` | 本站原创，依据 [docs.qoder.com](https://docs.qoder.com/zh/qoderwork/introduction) 官方文档核对撰写，共 19 篇 |
| 豆包工作 | `/doubaowork/` | 改编自 [DoubaoWorkGuide 指南](https://github.com/AlephAITech/DoubaoWorkGuide)（49 篇：上手 6 + 扩展 3 + 案例 35 + 进阶 2 + 速查 2 + 导览） |

> 历史：站点早期曾覆盖程序员向的 Trae IDE 与 Qoder 编程平台教程，2026-08 起定位收敛为办公人群，旧板块已下线（`/trae/*`、`/qoder/*` 已 301 至对应 Work 版板块）。

## 资源集

首页按领域探索，另有工具资源库、教程、Skills、工作流与组合专题。资源清单维护、生成和部署检查见 [HUB-MAINTENANCE.md](./HUB-MAINTENANCE.md)。搜索在浏览器本地过滤，不上传关键词。

## 开发

```bash
npm install
npm run dev     # 本地开发 http://localhost:5173
npm run build   # 构建到 docs/.vitepress/dist
npm run preview # 预览构建产物
```

## 部署

Vercel（或任意静态托管）：Framework 选 VitePress，Build Command `npm run build`，Output Directory `docs/.vitepress/dist`。`vercel.json` 内含旧路径 301 重定向。

部署域名可通过环境变量 `VITEPRESS_SITE_URL` 注入，用于 sitemap 地址生成。站点已接入 Microsoft Clarity 统计（配置于 `docs/.vitepress/config.ts` 的 `head`）。

## License

- 本站原创内容（TraeWork / QoderWork 板块、导览页、站点代码）：MIT
- WorkBuddy 板块改编内容：遵循来源项目协议（MIT），详见站点"关于"页
- 豆包工作板块改编内容：注明出处，权利归原始指南作者所有
- 商标归各自公司所有
