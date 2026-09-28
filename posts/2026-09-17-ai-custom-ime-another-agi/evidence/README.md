# Rime 英文词库学习（雾凇拼音 + 小狼毫 0.17）

三层方案，详见设计讨论（2026-07-29）：

- **L1 挖词补库** `mine_en_words.py` —— 从个人语料（默认 context-osv6 仓库，
  git ls-files）挖英文词，与 melt_eng 官方词库求差集，生成
  `Rime/en_dicts/en_custom.dict.yaml` 并确保 `melt_eng.dict.yaml` 挂载。
  **雾凇升级覆盖 melt_eng.dict.yaml 后重跑本脚本即可恢复挂载。**
- **L2 在线学习** `Rime/lua/en_learn.lua`（已挂进 rime_ice.custom.yaml 的
  engine/processors）被动记录上屏英文到 `Rime/en_learn_log.txt`；
  `merge_en_learn.py` 把出现 ≥2 次的新词并入 en_custom、清空日志并自动部署。
- **L3 排序** 维持雾凇官方权重比 拼音 1.2 > 英文 1.1；en_custom 按个人词频
  分档 100/70/50/30/15；冲突词加进 reduce_english_filter 或
  `Rime/en_dicts/en_custom_exclude.txt`（每行一词，重跑脚本生效）。

## 常用命令

```bash
# 重挖词库（换电脑/语料大更新后），需手工部署
~/bin/rime-en/mine_en_words.py
"/mnt/c/Program Files/Rime/weasel-0.17.0/WeaselDeployer.exe" /deploy

# 合并上屏学习到词库并自动部署（建议每周跑一次）
~/bin/rime-en/merge_en_learn.py
```

## Windows 计划任务（可选，每周日 20:00 合并学习）

```powershell
schtasks /create /tn "RimeEnLearnMerge" /tr "wsl -e /home/chuan/bin/rime-en/merge_en_learn.py" /sc weekly /d SUN /st 20:00
```

## 注意

- melt_eng 的 `enable_user_dict: false` 是雾凇官方刻意设定（避免英文调频
  顶掉汉字），本方案不动它，学习只落在 en_custom。
- 短代码词（vec/mut/ctx/req…）也进了词库；若觉得碍事，写进
  en_custom_exclude.txt 后重跑 mine_en_words.py。
- 部署是异步的，验证方式见 Temp/rime.weasel 日志；
  `strings build/melt_eng.table.bin | grep <word>` 可确认词已编译进词库。
