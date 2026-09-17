-- en_learn.lua
-- 英文上屏记录器（L2 在线学习）：监听 commit 事件，把上屏文本中的英文 token
-- 追加到 Rime 用户目录 en_learn_log.txt，由 merge_en_learn.py 周期并入
-- en_dicts/en_custom.dict.yaml。保持 melt_eng 的 enable_user_dict: false，
-- 学习只进 en_custom，不污染调频。
-- 挂载：rime_ice.custom.yaml -> engine/processors 增加 - lua_processor@*en_learn

local MIN_LEN = 3

local function log_path()
  local dir = rime_api:get_user_data_dir()
  local sep = "/"
  local dist = rime_api:get_distribution_code_name() or ""
  if dist:lower():match("weasel") then sep = [[\]] end
  return (dir .. sep .. "en_learn_log.txt"):gsub("/", sep)
end

local P = {}

function P.init(env)
  env.log_file = log_path()
  env.commit_notifier = env.engine.context.commit_notifier:connect(function(ctx)
    local text = ctx:get_commit_text()
    if not text or #text < MIN_LEN then return end
    -- 从中英混合上屏文本里提取纯英文片段（中文为 UTF-8 多字节，天然不匹配）
    local words = {}
    for w in text:gmatch("[A-Za-z][A-Za-z0-9'%-]*") do
      w = w:match("^['%-]*(.-)['%-]*$") -- 去掉首尾撇号/连字符
      if #w >= MIN_LEN then words[#words + 1] = w:lower() end
    end
    if #words == 0 then return end
    local f = io.open(env.log_file, "a")
    if f then
      f:write(table.concat(words, "\n"), "\n")
      f:close()
    end
  end)
end

function P.func(key, env)
  return 2 -- kNoop：纯监听，不消费任何按键
end

function P.fini(env)
  if env.commit_notifier then env.commit_notifier:disconnect() end
end

return P
