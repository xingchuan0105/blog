# 工作轨迹证据（2026-07-29 配置小狼毫）

- Rime 用户目录 `C:\Users\xingc\AppData\Roaming\Rime`：全部自定义文件时间戳 2026-07-29 11:43–12:31（约 50 分钟窗口，含安装+配置+部署）。
- 方案栈：小狼毫 Weasel 0.17.0 + 雾凇拼音 rime-ice + melt_eng 英文方案。
- `~/bin/rime-en/`：AI 生成的两层管线
  - `mine_en_words.py`：`git ls-files` 扫 context-osv6 语料 → 拆 snake_case/camelCase → 与官方词库求差集 → 词频分档 100/70/50/30/15 → 产出 `en_dicts/en_custom.dict.yaml`（1818 词）。
  - `merge_en_learn.py`：把 en_learn.lua 记录的上屏英文（≥2 次）并入词库 + 自动部署。
  - `Rime/lua/en_learn.lua`：L2 在线学习，挂进 `rime_ice.custom.yaml` engine/processors。
- en_custom 头部证据词：adr async avrag axum bbox bearer cfg chuan chunks codegen crates cta ctx deps deref deserialize docscope docx …（明显来自产品仓语料）。
- 细节决策见 `~/bin/rime-en/README.md`（含 melt_eng enable_user_dict:false 的缘由、Amazon→"阿妈粽"纠错置顶等）。
