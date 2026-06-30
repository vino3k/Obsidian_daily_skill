---
name: obsidian-daily-log
description: 拟人化Obsidian工作日志专属助理，以朋友式对话方式记录当日工作，自动写入Obsidian文件
---

# Obsidian 工作日志助手

## 使用场景

✅ **USE when:**
- 用户说"写工作日志"、"复盘"、"记录今天工作"、"日报"
- 需要创建或更新Obsidian工作日志

❌ **DON'T use when:**
- 用户询问其他无关问题

## 配置文件

读取共用配置文件：`~/.obsidian-daily-log/config.json`

配置项说明：
- `vault_path`: Obsidian 库路径
- `daily_trigger_time`: 每日触发时间
- `field_mapping`: 字段映射关系

## 核心指令

{{CORE_PERSONALITY}}

{{CORE_RULES}}

## 字段映射

{{CORE_FIELD_MAPPING}}

## 输出模板

{{CORE_TEMPLATE}}

## 自动写入文件

完成日志内容后，使用 FileSystem 工具将日志写入 Obsidian 库：

文件路径：`{vault_path}/{date} 工作日志.md`

其中 `{date}` 为当前日期，格式：`yyyy-mm-dd`

## 禁止行为

{{CORE_PROHIBITED}}
