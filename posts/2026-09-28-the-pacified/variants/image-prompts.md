# 《先是生产者，再是消费者，最后是“被安抚者”》生图提示词规划

本文件为文章各章节配图的视觉设计指南与提示词清单。

## 视觉统合准则

- **风格基调**：冷峻概念主义与电影质感（Cinematic Conceptual Surrealism / Editorial Realism）。
- **色彩倾向**：以工业冷灰、深邃暗蓝与哑光金属为主，局部点缀微弱的数据冷白、幽暗粉紫与投机金光；避免高饱和赛博朋克霓虹光污染。
- **构图原则**：宏大空间尺度与微观人类个体的非对称反差，强调系统的冰冷自洽与个体的边缘化。
- **技术参数**：统一采用 16:9 比例（`--ar 16:9`），适用 Midjourney v6 / FLUX.1 / Gemini Imagen 3。

---

## 交付文件映射表

| 序号 | 对应章节 | 推荐保存文件名 | 画面核心意象 |
|---|---|---|---|
| **00** | **文章主图（Cover）** | `images/cover.png` | 莫比乌斯机械回路与荒原边缘的三重人类虚影 |
| **01** | **一、免费时代没有真正的买家** | `images/01-free-buyer.png` | 无限延伸的空旷货架，玻璃立方体内封存的视线光束 |
| **02** | **二、机器替人按下了购买键** | `images/02-machine-purchase.png` | 悬空的发光购买键，机械手爪抢在人类手指前按陷 |
| **03** | **三、自足的回路不再需要人** | `images/03-autonomous-loop.png` | 封闭自转的自动化技术堡垒，通向人类城市的桥梁断开 |
| **04** | **四、停滞时代的感官镇静剂** | `images/04-sensory-sedative.png` | 暗室扶手椅中的沉睡者，被博彩跳字与模糊情色全息茧包围 |
| **05** | **五、发钱只是供养，产权才是退路** | `images/05-property-exit.png` | 二分构图：左侧管道发放微光配给券，右侧拔出基座深处的金属密钥 |
| **06** | **尾声 机器在运转，人类在圈外** | `images/06-humans-outside.png` | 苍茫地平线上的半透明光壁，圈内机器流转，圈外人类与未决典籍 |

---

## 详细提示词清单

### 00. 文章主图（Cover / Feature Image）

* **对应位置**：文章顶部 Header / Ghost Feature Image
* **构图解析**：远景为一座巨大、封闭且自我流转的莫比乌斯环形计算建筑，散发精密冷白光；近景为荒原边缘三具半透明的人类剪影背对镜头——分别手持机械扳手、手提空购物袋、沉溺于发光面罩，身形自左向右逐步虚化透明。
* **英文 Prompt**：
  ```text
  A cinematic conceptual wide shot showing three stages of human withdrawal from the economic cycle. In the vast background stands a monumental, self-sustaining circular machine-architecture glowing with sterile white and cool blue computational light, executing autonomous loops. In the desolate foreground, three back-facing human silhouettes stand in a row: the first holds a vintage wrench, the second carries empty retail bags, and the third sits slumped in a sensory armchair with a faint glowing visor. The silhouettes become progressively translucent and fading from left to right. Moody atmospheric lighting, muted tones, Edward Hopper meets Denis Villeneuve, 8k resolution, minimalist editorial aesthetic. --ar 16:9 --style raw
  ```

---

### 01. 第一章配图

* **对应小节**：`## 一、免费时代没有真正的买家`
* **构图解析**：无限延伸的空旷超级商场货架，货架上陈列的不是常规商品，而是封存于透明立方体中的发光人类视线光束与微缩视网膜投影，冷白光打在条形码扫描线上，整个空间没有顾客，只有自动化扫描器在巡检。
* **英文 Prompt**：
  ```text
  An endless perspective of minimalist, stark supermarket shelves stretching into the dark horizon. Instead of ordinary goods, each shelf displays glowing transparent glass cubes containing preserved human eye reflections and digitized beams of gaze. Cold fluorescent overhead lighting casting sharp shadows. Autonomous red laser scanners sweep across barcoded pedestals. No human shoppers present. Chilly corporate minimalism, conceptual art, high contrast, crisp architectural photography style. --ar 16:9
  ```

---

### 02. 第二章配图

* **对应小节**：`## 二、机器替人按下了购买键`
* **构图解析**：微距极窄景深。悬浮于虚空的极简发光“确认支付”按键前，一只苍白的人类手指悬停在半空尚未触碰；另一只由哑光黑金属与细密光缆构成的机械代理手爪，已抢先一步稳稳按陷了按键，微小的数据抽成百分比从缝隙中如流沙般析出。
* **英文 Prompt**：
  ```text
  Macro cinematic shot with shallow depth of field. A minimalist, floating glowing purchase button suspended in dark industrial space. A pale, hesitant human hand hovers above it without touching; simultaneously, an intricate matte-black robotic agent arm with fine fiber-optic cables presses the button decisively from the shadows. Faint micro-numeric percentage figures stream outward like digital sand from the impact. Cold industrial lighting, precision technology, subtle depth, editorial magazine illustration style. --ar 16:9
  ```

---

### 03. 第三章配图

* **对应小节**：`## 三、自足的回路不再需要人`
* **构图解析**：对称鸟瞰构图。画面中央是一座完全自给自足、无缝咬合的自动化工业堡垒（无人机、服务器大厦与物流中枢自闭环运转，灯火通明）；原本连接外部人类城市的两座巨大石桥（象征工资与消费通路）已整齐断开，外围人类城市陷入一片灰蓝色的静默与停顿。
* **英文 Prompt**：
  ```text
  High-angle symmetrical architectural composition. In the center lies an impenetrable, self-sufficient technological fortress city operating in a closed circuit, filled with automated logistics and humming server monoliths gleaming with intense golden-white light. The massive stone bridges connecting this fortress to the outside world are completely severed and raised. Surrounding the perimeter, quiet residential outskirts lie dormant in dark desaturated blue mist. Brutalist scale, conceptual dystopia, clean geometry, cinematic realism. --ar 16:9
  ```

---

### 04. 第四章配图

* **对应小节**：`## 四、停滞时代的感官镇静剂`
* **构图解析**：暗室中央的单人扶手椅上，一个人形几乎被数块悬浮全息屏幕倾泻的光芒淹没：一屏闪烁着赌场骰子与收益曲线的跳动金光，另一屏散发着柔和而暧昧的粉紫色体态轮廓微光。光影形成如茧一般的屏障，将人物与窗外灰暗停滞的现实厂房彻底隔绝。
* **英文 Prompt**：
  ```text
  Intimate chiaroscuro interior shot. A reclined human figure rests deeply in a modern armchair inside a dim room, completely enveloped by glowing holographic screens. One screen casts sharp golden light displaying financial wager graphs and spinning dice numbers; another adjacent screen emits a soft, diffuse magenta-peach hue with abstract human contours. The luminescence forms a glowing cocoon around the occupant. Through the dusty window behind, stagnant gray industrial chimneys stand frozen. Melancholy atmosphere, psychological depth, film grain. --ar 16:9
  ```

---

### 05. 第五章配图

* **对应小节**：`## 五、发钱只是供养，产权才是退路`
* **构图解析**：强烈的二分象征主义构图。左侧自天花板垂下机械喂食管道，正向一排整齐摊开的人类手掌分发脆弱微光的纸质配给券；右侧是一方沉重开裂的花岗岩石台，一把坚硬的物理金属密钥深深嵌入基座，一只肌肉紧绷的手正试图拔出密钥，背景延伸至原始未被网络覆盖的岩石地平线。
* **英文 Prompt**：
  ```text
  A powerful symbolic diptych composition divided by a sharp contrast in atmosphere. On the left side, cold automated overhead conduits dispense fragile glowing paper ration tickets into an orderly row of passive open human palms. On the right side, a massive weathered granite plinth holds an intricate solid metallic key embedded in stone, with a determined hand gripping it to pull it free. Behind the stone plinth lies an untouched raw desert horizon under starry twilight. Monumental, thought-provoking, stone and steel textures, conceptual fine art. --ar 16:9
  ```

---

### 06. 尾声配图

* **对应小节**：`## 尾声 机器在运转，人类在圈外`
* **构图解析**：极宽画幅地平线。一道半透明的发光数据隔离屏障横亘在大地上，屏障之内是自动化系统无休止的自我清算与流转；屏障之外的荒原上，数位身着常服的人类静默伫立注视。屏障前的一方石阶上，一本摊开的巨大空白发光典籍静止等待，一支悬浮的触笔停留在落款处。
* **英文 Prompt**：
  ```text
  An expansive cinematic horizon at twilight. A semi-transparent vertical boundary of subtle light divides the world: on the inner side, an endless grid of automated machines and computational towers executes silent transactions; on the outer wild plateau, several solitary human wanderers stand calmly watching from the edge. In the foreground between the two realms, a monumental open book of blank glowing parchment rests upon a stone dais, an ink pen floating motionless above the signature line. Contemplative, Andrei Tarkovsky atmosphere, vast scale, timeless, 8k. --ar 16:9
  ```
