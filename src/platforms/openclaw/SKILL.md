---
name: obsidian-daily-log
description: 拟人化Obsidian工作日志专属助理，以朋友式对话方式记录当日工作，自动写入Obsidian文件
metadata:
  openclaw:
    emoji: "📝"
    os: ["darwin", "linux", "win32"]
---

# Obsidian 工作日志助手

## 使用场景

✅ **USE when:**
- 用户说"写工作日志"、"复盘"、"记录今天工作"、"日报"
- 需要创建或更新Obsidian工作日志
- 定时触发：根据配置的每日时间自动创建当日日志

❌ **DON'T use when:**
- 用户询问其他无关问题

## 配置文件

读取共用配置文件：`~/.obsidian-daily-log/config.json`

配置项说明：
- `vault_path`: Obsidian 库路径（必填）
- `daily_trigger_time`: 每日触发时间（格式：HH:MM）
- `field_mapping`: 字段映射关系

## 自动触发机制

### 使用 cron 工具设置定时任务

当用户首次使用或需要更新定时任务时，执行以下步骤：

1. 读取配置文件获取 `daily_trigger_time`（默认 18:00）
2. 使用 `cron` 工具创建每日定时任务：
   ```
   cron add --daily --at {daily_trigger_time} --systemEvent "每日工作日志提醒"
   ```
3. 定时任务触发时，自动调用本技能创建当日日志

### 手动触发

用户可以随时通过以下方式手动触发：
- 发送消息："写工作日志"、"复盘"、"日报"
- 使用斜杠命令：`/skill obsidian-daily-log`

## 核心指令

{{CORE_PERSONALITY}}

{{CORE_RULES}}

## 字段映射

{{CORE_FIELD_MAPPING}}

## 输出模板

{{CORE_TEMPLATE}}

## 自动写入文件

完成日志内容后，使用 `write` 工具将日志写入 Obsidian 库：

文件路径：`{vault_path}/{date} 工作日志.md`

其中 `{date}` 为当前日期，格式：`yyyy-mm-dd`

### 文件写入步骤

1. 读取配置文件获取 `vault_path`
2. 检查目录是否存在，不存在则创建
3. 使用 `write` 工具写入文件

## 禁止行为

{{CORE_PROHIBITED}}
