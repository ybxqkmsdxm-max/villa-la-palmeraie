# original vs clone · 克隆评估报告

## 结论
- 原站 URL: https://thehotel.framer.website/
- 克隆 URL: http://127.0.0.1:4173/
- 自动推断复杂度: L1
- 复刻模式建议: 视觉复刻 / 内容爆改
- 自动报告边界: 结构、数量、框架、console 可自动比；传入 visual-diff 后可纳入像素差异分。内容残留和法务仍需审计。

## 技术信号
| 项目 | 原站 | 克隆站 |
|---|---|---|
| title | My Framer Site | My Framer Site |
| lang | en | en |
| frameworks | none | none |
| scrollHeight | 6566 | 6566 |
| h1 | A place truly worth staying. | A place truly worth staying. |

## 数量对比
| 指标 | 原站 | 克隆站 | 自动评分 |
|---|---:|---:|---:|
| sections | 10 | 10 | 5/5 |
| links | 37 | 37 | 5/5 |
| images | 13 | 13 | 5/5 |
| video | 0 | 0 | 5/5 |
| canvas | 0 | 0 | 5/5 |
| forms | 0 | 0 | 5/5 |
| buttons | 0 | 0 | 5/5 |
| inputs | 0 | 0 | 5/5 |
| interactive | 38 | 38 | 5/5 |
| scripts | 2 | 1 | 2/5 |

## 复刻评分
- 源证据: 3/5
- 结构保真: 5/5
- 视觉保真: 5/5
- 动效/交互: 5/5
- 响应式: 4/5
- 功能完整: 5/5
- 内容替换: 需人工看文案残留
- 法务/部署风险: 需人工核查 license / 素材

## Console
- 原站 console errors: 0
- 克隆 console errors: 0
- 原站 page errors: 0
- 克隆 page errors: 0

## 路由覆盖
- 原站路由: 18
- 克隆路由: 18
- 覆盖率: 100%
- 原站 route map: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\original-route-map.json
- 克隆 route map: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\routes-clone\clone-route-map.json
- 缺失路由: 无
- 额外路由: 无


## 交互覆盖
- 原站可见交互目标: 37
- 克隆可见交互目标: 37
- 原站 canvas 目标: 0
- 克隆 canvas 目标: 0
- 原站 changed actions: 21/22
- 克隆 changed actions: 20/22
- 原站 interaction probe: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\original-interactions.json
- 克隆 interaction probe: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\interactions-clone\clone-interactions.json
- 判断: 交互数量信号不一致，需要检查缺失状态或过度实现。


## 截图证据
- 原站侦察: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\original-recon.json
- 克隆侦察: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\clone-recon.json
- 像素差异: C:\Users\User\.gemini\antigravity\scratch\thehotel-framer-clone\RECON\visual-diff-1440.json
- 像素差异率: 0.005923295935289539
- 原站截图: screenshots\original-1440.png, screenshots\original-768.png, screenshots\original-390.png
- 克隆截图: screenshots\clone-1440.png, screenshots\clone-768.png, screenshots\clone-390.png

## 已知缺口
- 未传入 visual-diff 时，视觉保真需要打开截图人工确认。
- 法务、素材授权、品牌替换完整度需要人工核查。
