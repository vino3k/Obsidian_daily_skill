# Changelog

## [1.0.2] - 2026-06-30

### 新增功能

- 添加 `.gitignore` 文件，忽略 `deploy/` 构建产物目录
- 添加 `README.md` 文档，包含安装、配置、使用说明

## [1.0.1] - 2026-06-30

### 功能优化

- 重构部署架构：SKILL.md 使用模板占位符，deploy.js 在部署时自动合并 core 文件内容
- 修复 core 文件与 SKILL.md 内容冗余问题，确保修改 core 文件能真正影响技能行为
- 简化部署脚本，移除不必要的 core 文件复制步骤

## [1.0.0] - 2026-06-30

### 新增功能

- 创建跨平台 Obsidian 工作日志 Skill，支持 TRAE 和 OpenClaw 两个平台
- 实现拟人化对话式日志记录，摒弃流水线问答模式
- 智能字段映射，自动归类用户口述内容到对应模板字段
- 自动写入 Obsidian 文件，支持配置自定义库路径
- 支持 OpenClaw cron 定时触发，每日自动提醒创建日志
- 创建共用配置文件 `~/.obsidian-daily-log/config.json`
- 创建部署脚本 `deploy.js`，一键部署到各平台

### 项目结构

- `src/core/`: 核心逻辑文件（personality、rules、field-mapping、template、prohibited）
- `src/platforms/trae/`: TRAE 平台适配
- `src/platforms/openclaw/`: OpenClaw 平台适配（含 cron 自动触发）
- `deploy/`: Git 部署结构，符合 OpenClaw 技能安装规范
- `deploy.js`: 一键部署脚本
