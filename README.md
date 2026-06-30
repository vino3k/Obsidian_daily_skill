# Obsidian Daily Log Skill

跨平台 Obsidian 工作日志智能技能，支持 TRAE 和 OpenClaw 两个平台。

## 功能特性

- 🤖 **拟人化交互**：以朋友式对话方式记录当日工作，摒弃流水线问答模式
- 📝 **智能字段映射**：自动归类用户口述内容到对应模板字段
- 💾 **自动写入文件**：完成后自动写入 Obsidian 库
- ⏰ **定时触发**：OpenClaw 支持 cron 定时提醒创建日志
- 🔗 **跨平台支持**：TRAE 和 OpenClaw 双平台适配

## 安装

### 方式一：本地部署

```bash
# 克隆仓库
git clone https://github.com/vino3k/Obsidian_daily_skill
cd Obsidian_daily_skill

# 运行部署脚本
node deploy.js
```

### 方式二：OpenClaw 安装

```bash
# 通过 Git 仓库安装
openclaw skills install https://github.com/vino3k/Obsidian_daily_skill
```

## 配置

编辑配置文件 `~/.obsidian-daily-log/config.json`：

```json
{
  "vault_path": "C:\\Users\\YourName\\Obsidian\\Vault",
  "daily_trigger_time": "18:00",
  "output_format": "markdown"
}
```

### 配置项说明

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `vault_path` | Obsidian 库路径 | `~/Obsidian/Vault` |
| `daily_trigger_time` | 每日触发时间 | `18:00` |
| `output_format` | 输出格式 | `markdown` |

## 使用

### TRAE

在 TRAE 对话中说：
- "写工作日志"
- "复盘"
- "记录今天工作"
- "日报"

### OpenClaw

**手动触发：**
```
/skill obsidian-daily-log
```

**定时触发：**
首次使用时，技能会引导你设置 cron 定时任务。

## 项目结构

```
Obsidian_daily_skill/
├── src/
│   ├── core/              # 核心逻辑（跨平台共享）
│   │   ├── personality.md # 人设定义
│   │   ├── rules.md       # 运行规则
│   │   ├── field-mapping.md # 字段映射规则
│   │   ├── template.md    # 日志模板
│   │   └── prohibited.md  # 禁止行为
│   └── platforms/         # 平台适配层
│       ├── trae/SKILL.md  # TRAE 格式技能模板
│       └── openclaw/SKILL.md # OpenClaw 格式技能模板
├── deploy.js              # 一键部署脚本
├── VERSION.txt            # 版本号
├── CHANGELOG.md           # 变更日志
└── README.md              # 本文档
```

## 部署流程

部署脚本会自动完成以下操作：

1. 加载 `src/core/` 下的核心文件
2. 将核心内容合并到各平台的 SKILL.md 模板中
3. 部署到 TRAE 技能目录 `~/.trae-cn/skills/`
4. 部署到 OpenClaw 技能目录 `~/.openclaw/workspace/skills/`
5. 生成 Git 部署结构到 `deploy/` 目录
6. 检查并创建共用配置文件

## 开发

### 修改核心逻辑

编辑 `src/core/` 下的文件后，重新运行部署脚本：

```bash
node deploy.js
```

### 添加新平台

在 `src/platforms/` 下创建新目录和 SKILL.md 模板，然后修改 `deploy.js` 添加部署逻辑。

## 版本

当前版本：1.0.2

## 许可证

MIT
