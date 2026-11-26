# 交接文档：五平台分发重构与 B 站代码动画工作流

> 日期：2026-11-15
> 状态：分发体系与音频链路已跑通；代码动画引擎（Three.js + SVG + GSAP）待实现
> 适用对象：接手本仓视频产线的人，或两周后的作者本人
> 相关文档：[bilibili-workflow.md](bilibili-workflow.md) · [publishing.md](publishing.md) · [channel-adaptation.md](channel-adaptation.md) · [writing-standards.md](writing-standards.md)

---

## 0. 一页纸摘要

**这一轮改了什么**：把内容主阵地从"公众号 + Ghost"改为 **英文 Substack / 中文 CSDN + 掘金 + Linux.do + B站**；Ghost 降为档案母库与图床 CDN；公众号、知乎（仅回答体）、X 降为辅线。同时新增 B 站"不露脸、不配音或本人音色克隆"的代码动画短片产线。

**已完成且实测通过**：
- 五平台分发规范与四条推送链路（`adapt_post.py` / `publish_linuxdo.py` / `ego_publish.mjs`）。
- 个人音色克隆：百炼 `cosyvoice-v3.5-plus` 音色已注册并通过审核（`status: OK`），`voice_id` 存 `~/.config/blog-publish.env`。
- 音频驱动链路：`tts_sync.py` 按分幕合成、`ffprobe` 测长、回写 `storyboard.json`、拼 `narration.wav`；`render_bili_video.mjs` 支持人声 + 压低 BGM 双轨混音（已做 2 秒冒烟验证，输出 h264 + aac 双流对齐）。

**未完成且是下一步的主要工作**：
- **代码动画引擎尚未实现**。当前 `init_bili_video.py` 只有五种 Canvas 2D 原语（`hook` / `metric` / `diagram` / `chart` / `quote`），画面上限是"干净的动态信息图"，达不到 Vibe 知识赛道头部账号的质感。
- `render_bili_video.mjs` 启动 Chrome 时**未开启 WebGL 相关参数**，直接接 Three.js 会失败或回退到软件渲染。必须先改。
- 无联系表（contact sheet）预览模式；无本地 vendor 的 three.js / gsap（依赖 CDN 会让离线渲染不可靠）。
- 六条推荐选题中，尚未产出任何一集成片。

**核心判断**：画质差距不在"用不用多模态模型"，而在**是否用一镜到底的连续空间叙事**替代整屏切页。头部账号（比特新语 40 天 89 万粉）的衰退曲线也证明：靠"黑底霓虹粒子 + 熵增"公模只能吃窗口期，第 10 条之后播放中位数掉到 27%。所以引擎要走"正交相机 2.5D 空间 + SVG 矢量笔触 + DOM 排版"的混合路线，做别人抄不动的视觉体系。

---

## 1. 关键决策与依据（避免后人重复论证）

### 1.1 平台取舍

| 决策 | 依据 |
|---|---|
| 英文主场 Substack，用原生 `.substack.com` 域 | 实测案例：Jenny Ouyang 在 2,000 订阅时绑自定义域，Google 与 AI 搜索流量骤降后被迫切回子域。新域零权威度是硬伤 |
| Hacker News 只投"带制品"的内容 | 无名氏投纯观点长文几乎上不了首页；带开源脚本、交互沙盘、硬数据比价的帖子不看履历 |
| 放弃 LinkedIn 作为冷启动起点 | 算法约 50% 权重看主页履历一致性与人脉，无外企高管标签时启动极慢，降为同步渠道 |
| 小红书剔除主阵地 | 跑通的是面向 C 端的效率工具与"听劝开发日志"，找不到与"企业 AI 价值捕获 / RAG 重排序"调性匹配的中腰部 B2B 账号 |
| 知乎只发回答体，停止整篇导入 | 仓内 log.md 已记录：同样零粉丝，整篇导入《被安抚者》得 2 阅读，针对性回答《黄仁勋 vs 辛顿》得 229 阅读 |
| CSDN / 掘金 / Linux.do 升为中文确定性底座 | 这三个地方不看学历与前司，只看能否解决具体报错、省钱配置与选型痛点；CSDN 搜索收录权重最高 |

### 1.2 B 站赛道路径

| 决策 | 依据 |
|---|---|
| 不露脸、不做口播 | 与作者实际条件匹配；且 B 站知识区已验证该形态可行（比特新语、土豆未响应、理性漫游\_均为零出镜） |
| 时长分轨：短片 110–160 秒无配音；深度解说 4–8 分钟用本人克隆音色 | 无声纯看字超过 3 分钟认知疲劳陡增、完播率断崖；而纯无声也吃不到 B 站"后台听视频"人群。故按体裁分轨 |
| 克隆本人音色，不用公共 TTS 音 | 公共默认音在知识区被贴"机器味"标签，完播率比真人低 20–40%；本人音色克隆可追平 |
| 复刻时长：土豆未响应 10 条里 7 条精确卡 1 分 52–53 秒 | 模板化时长本身就是降低观众决策成本的手段 |

### 1.3 音色方案选型

选用**阿里云百炼 `cosyvoice-v3.5-plus`**，未选本地方案（IndexTTS-2 / GPT-SoVITS v4）的原因是：

- 本机 RTX 4060 为 **8GB 显存**，IndexTTS-2 在 FP32 下约 6.7GB，Windows WDDM 机制下极易 OOM，需开 FP16 才能稳定（~4GB）；
- 文章高频出现中英混读（RAG / MCP / Palantir / DeepSeek），百炼的文本前端与 `hot_fix` 纠音表命中率最高；
- `DASHSCOPE_API_KEY` 已在 `context-osv6/avrag-rs/.env` 中现成可用，零额外开户成本；
- 原生支持 `enable_aigc_tag=True`，直接满足 GB 45438-2025 的隐式标识要求。

**成本量级**：单条 5 分钟视频约 1,500 字，成本约 0.15–0.3 元。

---

## 2. 已交付文件清单（含实测状态）

### 2.1 规范文档

| 文件 | 内容 | 状态 |
|---|---|---|
| `AGENTS.md` | 阵地战略、任务路由表、仓库地图、凭据边界（Web 登录态统一复用 `ego`） | 已重写 |
| `docs/writing-standards.md` | 定位改为"草根实战派 × 一线业务与 AI 构建者"，选题优先序按确定性排序 | 已重写 |
| `docs/channel-adaptation.md` | 五主阵地改写规则：Substack / CSDN / 掘金 / Linux.do / B站 | 已重写 |
| `docs/repo-conventions.md` | 新增 `exports/` 与 `video/` 目录规范、`channels` frontmatter 字段 | 已重写 |
| `docs/publishing.md` | 五平台连通与推送手册 | 已重写 |
| `docs/bilibili-workflow.md` | 头部 + 腰部账号多维拆解、六条规律、五步制作流水线 | 已新建 |

### 2.2 脚本

| 文件 | 职责 | 实测状态 |
|---|---|---|
| `scripts/adapt_post.py` | 生成 `exports/{substack,csdn,juejin,linuxdo}.md`；剥离公众号残留话术；图片重写为 Ghost CDN HTTPS | ✅ 已在 `posts/2026-11-13-distill-coworkers-cyber-fortune-telling/` 实跑，4 份成稿生成正常 |
| `scripts/publish_linuxdo.py` | Discourse REST API 发帖（默认 dry-run） | ✅ `--dry-run` 通过；`--publish` 未测（缺 `LINUXDO_API_KEY`） |
| `scripts/ego_publish.mjs` | 经 Windows `ego` 打开 Substack / CSDN / 掘金 / Linux.do / B站编辑器并填稿，停在发布前人工闸 | ⚠️ 四通道 `--dry-run` 通过（标题/正文提取正常）；**真实 DOM 注入未验证** |
| `scripts/voice_clone.py` | 百炼 `voice-enrollment` HTTP API：`enroll` / `list` / `status` | ✅ 已成功注册音色，`status: OK` |
| `scripts/tts_sync.py` | 分幕合成 + `ffprobe` 测长 + 回写 `storyboard.json` + 拼 `narration.wav` | ⚠️ `--dry-run` 通过；真实合成仅用内联脚本验证过同款调用链路 |
| `scripts/init_bili_video.py` | 生成 `video/storyboard.json` 与 `video/scene.html`（五种 Canvas 2D 原语） | ✅ 生成正常；**画质不足，待升级为混合引擎** |
| `scripts/render_bili_video.mjs` | Headless Chrome 逐帧截图 → 直推 FFmpeg 压制 MP4，支持 `--narration` + `--bgm` 双轨混音 | ✅ 2 秒双轨冒烟通过（`h264` + `aac`，时长精确对齐 2.000s） |

### 2.3 已完成的一次性动作

- 从 `/mnt/c/Users/xingc/Documents/录音/录音.m4a`（全长 113.39s）中，用 `silencedetect` 扫出无长停顿片段，截取 **88.50s–106.10s（17.6s）** 作为克隆参考音频，开降噪预处理后注册。
- 音色 ID 已写入 `~/.config/blog-publish.env`（`BAILIAN_VOICE_ID` / `BAILIAN_TTS_MODEL`，权限 600，不入库）。
- 试听样本已输出至 `C:\Users\xingc\Documents\录音\试听样本_cosyvoice.mp3`（11.68s，186,918 bytes）——**作者尚未确认听感**。

---

## 3. 下一步：升级为 Three.js + SVG + GSAP 混合引擎

### 3.1 为什么必须升级

当前 Canvas 2D 原语的问题是**每一幕都是独立整屏**，本质仍是"带过渡的 PPT"。头部账号的高级感来自两点，当前实现都不具备：

1. **连续空间叙事**：核心对象跨镜头持续存在并变形，靠相机推拉旋转切换焦点，全片不切屏；
2. **几何与笔触的质感分层**：正交投影带来的体积感、单向光源的明暗、SVG 一笔一笔画出来的坐标轴与标注。

### 3.2 目标架构：三层叠合

```
┌─ Layer 2 · DOM + CSS ────────────────────────────┐
│  中文排版（Chromium 原生亚像素渲染）、毛玻璃卡片    │
│  backdrop-filter、动态计数器                      │
├─ Layer 1 · SVG ─────────────────────────────────┤
│  stroke-dashoffset 手绘描边（坐标轴/标注/曲线）    │
│  clipPath 遮罩揭示、feTurbulence 微噪点质感         │
├─ Layer 0 · Three.js ────────────────────────────┤
│  OrthographicCamera 等轴测 2.5D                    │
│  等值 position(10,10,10)、单向光、三面明暗         │
│  CatmullRomCurve3 管道 + InstancedMesh 数据粒子     │
└──────────────────────────────────────────────────┘
```

### 3.3 强制技术约束（踩坑点，务必遵守）

- **两个 iso 约定不可混用**：真等轴测（屏幕轴 ±30°，用 `position.set(d,d,d)` + `OrthographicCamera`）或 2:1 暗角测（~26.57°，`(col-row)*TW/2, (col+row)*TH/4`）。同一场景只用一种。
- **绝不加 `perspective`**：等轴测是平行投影，远处物体不得缩小。加了 `perspective` 就变成"倾斜的 3D 卡片"，不是 iso。
- **高度只沿 Z 抬升，不用 scale 伪造**：scale 会破坏平行投影的一致性。
- **三面明暗固定单向光**：顶面最亮、左侧中等、右侧最暗，全场景一致。
- **禁止 CSS `transition` / `setInterval` / `requestAnimationFrame` 驱动动画**。全部动画挂在唯一一根 GSAP 主时间轴（`paused: true`）或纯时间函数 `render(t)` 上，由 `window.__renderAt(t)` 通过 `tl.seek(t)` 精确拨动。
- **闭式弹簧 + 轻微过冲**替代线性缓动（`back.out(1.4)` 或阻尼弹簧）；容器先形变、文字后进入、文字先退场，避免重叠。

### 3.4 必须先改的两处

**（1）`render_bili_video.mjs` 增加 WebGL 启动参数**

当前只有：

```js
args: ["--no-sandbox", "--disable-gpu-sandbox"],
```

需改为（按优先级尝试本机 GPU，失败回退软件渲染）：

```js
args: [
  "--no-sandbox",
  "--disable-gpu-sandbox",
  "--use-gl=angle",
  "--use-angle=gl",          // 或 swiftshader 兜底
  "--enable-unsafe-swiftshader",
  "--disable-dev-shm-usage",
],
```

并在渲染前断言 WebGL 可用：

```js
const webglOk = await page.evaluate(() => {
  const c = document.createElement("canvas");
  return !!(c.getContext("webgl2") || c.getContext("webgl"));
});
```

**（2）新增 `--contact-sheet` 模式**

渲染全片需数分钟，必须先出联系表排查。做法：按每个节拍或每 2–3 秒抽帧，用 FFmpeg 拼 4×4 网格：

```bash
ffmpeg -y -i frame-%02d.png -filter_complex "tile=4x4" sheet.png
```

验收标准：一眼能看出无穿模、无文字出框、无遮挡错位、无超过 2 秒的节奏冷区。

**（3）vendor 本地依赖**

把 `three.module.js` 与 `gsap.min.js` 存到 `scripts/vendor/`，`scene.html` 用相对路径引用。不依赖 CDN，保证离线渲染确定性。

### 3.5 首条试验片分镜（《把员工的聊天记录喂给 AI，只是一场包装华丽的赛博算命》）

刻意设计为**一镜到底**，五个连续空间段落：

| 段落 | 时间 | 画面 | 技术要点 |
|---|---|---|---|
| ① 钩子 | 0–12s | 正交等轴测空间里一台悬浮的 3D 终端，聊天消息方块沿贝塞尔管道流入玻璃蒸馏柱，柱顶折射出水晶球 | `CatmullRomCurve3` + `TubeGeometry`；`InstancedMesh` 粒子沿曲线流动 |
| ② 起源 | 12–38s | 相机平滑拉远抬升，蒸馏柱降为背景，前景升起四个立体方框（接入 IM → 导出文档 → 套框架 → 生成分身），上方红斜杠标注"原作初衷：朋克讽刺" | 相机 `lerp` 位移 + `lookAt` 缓动；方框按物理自下而上 stagger 弹入 |
| ③ 概念拆穿 | 38–65s | 相机侧移 45°，切换为双栏对照：左侧钴蓝边框的"Hinton 2015 神经网络压缩"，右侧信号红边框的"聊天记录萃取"，中间竖线裂开 | SVG `stroke-dashoffset` 画框；DOM 卡片承载中文；`clipPath` 揭示 |
| ④ 机制一 | 65–105s | 四层半透明玻璃过滤板沿 Z 轴爆炸展开（临场直觉 / 敷衍防御 / 运气 / 叙事谬误），粒子穿过后只剩红噪点 | 共享 `--gap` 变量统一 explode/assemble；`power3.inOut` |
| ⑤ 机制二 | 105–140s | 相机横移切入 3D 散点空间：先画剧烈扭曲红线穿过全部散点（过拟合），再画平滑钴蓝直线（可泛化），最终相机拉高俯瞰三座"自动化 / 副驾驶 / 智能平台"立体塔 | SVG 手绘红线 + 3D 散点；末帧定格为黑底白字收束 |

**配音**：各幕在 `storyboard.json` 写 `narration`（口语短句，15–20 字断句），跑 `tts_sync.py` 自动按实际音频时长回写每幕 `duration`。

### 3.6 执行顺序（建议）

1. 改 `render_bili_video.mjs` 的 WebGL 参数 + 加 `--contact-sheet`；
2. 把 three.js / gsap 落到 `scripts/vendor/`；
3. 新写 `scripts/scene_engine/`（或直接生成完整 `scene.html`）实现上述五段分镜；
4. 先只渲画面出联系表，**作者确认视觉质感达标后**再接 `tts_sync.py` 出人声；
5. 全片渲染 → `ego_publish.mjs --channel bilibili` 填稿，人工确认 AI 声明后投稿。

---

## 4. 环境与凭据（只记位置，不记值）

| 项 | 位置 | 备注 |
|---|---|---|
| 百炼 API Key | `context-osv6/avrag-rs/.env` → `DASHSCOPE_API_KEY` | 已可用 |
| 克隆音色 | `~/.config/blog-publish.env` → `BAILIAN_VOICE_ID` / `BAILIAN_TTS_MODEL` | 权限 600，禁止入库 |
| Linux.do API | `~/.config/blog-publish.env` → `LINUXDO_API_KEY` / `LINUXDO_API_USERNAME` | **当前未配置**，需先 `--list-categories` 或走 ego 路线 |
| Web 平台登录态 | Windows 侧 `ego`（`~/.local/bin/ego` → `ego lite`，已验证 `0.6.3.14 / bridge ok`） | Substack / CSDN / 掘金 / Linux.do / B站 全部复用 |
| Ghost / VPS | `context-osv6/avrag-rs/.env` | 仅用于母库与图床 CDN |
| 渲染依赖 | `/usr/bin/google-chrome`、`/usr/bin/ffmpeg`、全局 `playwright@1.62.1` | `render_bili_video.mjs` 通过 `PLAYWRIGHT_PATH` 环境变量解析 |

### 已知坑

1. **`ego_publish.mjs` 的 DOM 选择器是尽力而为的猜测**，从未对真实编辑器验证。第一次实跑必然要按 `page.snapshot()` 输出调整 selector。若某平台注入失败，退回手动粘贴（`exports/*.md` 已可直接复制）。
2. **`tts_sync.py` 依赖 `dashscope`**。本机全局 Python 未安装，脚本会自动走 `uv run --no-project --with dashscope`。若 venv 内已有 `dashscope`，优先用 venv 的 `sys.executable`。
3. **国内 DashScope 端点必须绕过本地代理**。两个脚本都已显式清理 `HTTP(S)_PROXY`。新增调用时别忘了。
4. **`deploy-blog-post.sh` 的 `CDN_DIR` 年月是硬编码的**，跨月发布前先改，否则图片会落到旧月份目录（URL 仍可访问，但目录会乱）。
5. **B 站投稿后 24 小时内不要反复改标题/封面/重传**，会触发"投稿异常"隐形限流。
6. **AI 声明必须勾选**。依据《人工智能生成合成内容标识办法》（2025-09-01 施行）+ GB 45438-2025，合成人声属于必须显式标识的内容；隐瞒被检出会导致大幅限流。主动标注本身不降权（TikTok / YouTube 均已明示）。
7. **克隆音色不要用公共 TTS 的默认音，也不要克隆他人声音**。克隆本人音色不涉侵权；克隆他人需授权。

---

## 5. 复现命令

```bash
cd /home/chuan/blog

# 1. 生成四端适配稿（CSDN/掘金/Linux.do 需母稿已推 Ghost 才有 CDN 图）
python3 scripts/adapt_post.py --post posts/<YYYY-MM-DD>-<slug>

# 2. 音色（已完成，仅供参考）
python3 scripts/voice_clone.py list --prefix chuan
python3 scripts/voice_clone.py status --voice-id "$BAILIAN_VOICE_ID"

# 3. 视频工程 → 配音对齐 → 渲染
python3 scripts/init_bili_video.py --post posts/<YYYY-MM-DD>-<slug>
python3 scripts/tts_sync.py --post posts/<YYYY-MM-DD>-<slug> --dry-run
python3 scripts/tts_sync.py --post posts/<YYYY-MM-DD>-<slug>
node scripts/render_bili_video.mjs \
  --scene posts/<YYYY-MM-DD>-<slug>/video/scene.html \
  --out   posts/<YYYY-MM-DD>-<slug>/video/out.mp4 \
  --fps 30 \
  --narration posts/<YYYY-MM-DD>-<slug>/video/narration.wav \
  --bgm /path/to/bgm.mp3 --bgm-vol 0.12

# 4. 分发
node scripts/ego_publish.mjs --channel substack --post posts/<YYYY-MM-DD>-<slug>
node scripts/ego_publish.mjs --channel csdn     --post posts/<YYYY-MM-DD>-<slug>
node scripts/ego_publish.mjs --channel juejin   --post posts/<YYYY-MM-DD>-<slug>
node scripts/ego_publish.mjs --channel linuxdo  --post posts/<YYYY-MM-DD>-<slug>
node scripts/ego_publish.mjs --channel bilibili --post posts/<YYYY-MM-DD>-<slug>
```

---

## 6. 待作者确认的三件事

1. **试听样本听感**：`C:\Users\xingc\Documents\录音\试听样本_cosyvoice.mp3` 是否达标？若偏急偏高，调 `tts_sync.py` 的 `--rate`（默认 1.08，可降到 1.0）；若音色不像，用录音中另一段 15 秒重新 `enroll` 覆盖。
2. **BGM 素材**：仓库内还没有可商用纯音乐。需提供 1–2 首 BPM 95–120、无歌词的曲目，放到 `posts/<dir>/video/` 或统一放 `assets/bgm/`。
3. **Substack 地址**：`ego_publish.mjs` 的 `--substack-url` 默认指向 `https://substack.com/publish/post`，如果你已创建具体 publication，应传出版物后台 URL。

---

## 7. 六条待转化选题（按确定性排序）

来自 `docs/bilibili-workflow.md`，均自带冲突与硬数据：

1. 《AI 时代，作弊成了衡量智力的唯一标准？》（对标头部爆款《刷分的捷径》但立意更深）
2. 《为什么全员都在用 AI，公司效率却没提升？（MIT 95% 零回报拆解）》
3. 《AI 把蛋糕做大 52 万亿，为什么脑力工资反而跌三成？》（挂 `china-economy` 沙盘）
4. 《把同事聊天记录喂给 AI，为什么是一场赛博算命？》（本次试验片）
5. 《输入法偷看你二十年：我用 AI 在 35 分钟夺回键盘主权》
6. 《2026 诺贝尔经济学奖：两分钟看懂为什么印钱救不了滞胀》
