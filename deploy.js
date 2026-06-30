const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILL_NAME = 'obsidian-daily-log';
const ROOT_DIR = __dirname;
const SRC_DIR = path.join(ROOT_DIR, 'src');
const CORE_DIR = path.join(SRC_DIR, 'core');
const PLATFORMS_DIR = path.join(SRC_DIR, 'platforms');
const DEPLOY_DIR = path.join(ROOT_DIR, 'deploy');

const TRAE_SKILL_PATH = path.join(os.homedir(), '.trae-cn', 'skills', SKILL_NAME);
const OPENCLAW_SKILL_PATH = path.join(os.homedir(), '.openclaw', 'workspace', 'skills', SKILL_NAME);
const GIT_DEPLOY_PATH = path.join(DEPLOY_DIR, 'skills', SKILL_NAME);

const CONFIG_PATH = path.join(os.homedir(), '.obsidian-daily-log', 'config.json');

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`Created directory: ${dirPath}`);
    }
}

function loadCoreFiles() {
    return {
        personality: fs.readFileSync(path.join(CORE_DIR, 'personality.md'), 'utf-8'),
        rules: fs.readFileSync(path.join(CORE_DIR, 'rules.md'), 'utf-8'),
        fieldMapping: fs.readFileSync(path.join(CORE_DIR, 'field-mapping.md'), 'utf-8'),
        template: fs.readFileSync(path.join(CORE_DIR, 'template.md'), 'utf-8'),
        prohibited: fs.readFileSync(path.join(CORE_DIR, 'prohibited.md'), 'utf-8')
    };
}

function mergeSkillTemplate(templatePath, coreFiles) {
    let content = fs.readFileSync(templatePath, 'utf-8');
    content = content.replace('{{CORE_PERSONALITY}}', coreFiles.personality);
    content = content.replace('{{CORE_RULES}}', coreFiles.rules);
    content = content.replace('{{CORE_FIELD_MAPPING}}', coreFiles.fieldMapping);
    content = content.replace('{{CORE_TEMPLATE}}', coreFiles.template);
    content = content.replace('{{CORE_PROHIBITED}}', coreFiles.prohibited);
    return content;
}

function writeMergedSkill(content, destPath) {
    ensureDir(path.dirname(destPath));
    fs.writeFileSync(destPath, content, 'utf-8');
    console.log(`Written: ${destPath}`);
}

function deploy() {
    console.log('\n=== Obsidian Daily Log Skill Deployment ===\n');

    console.log('1. Loading core files...');
    const coreFiles = loadCoreFiles();
    console.log('   Loaded: personality.md, rules.md, field-mapping.md, template.md, prohibited.md');

    console.log('\n2. Ensuring directories...');
    ensureDir(TRAE_SKILL_PATH);
    ensureDir(OPENCLAW_SKILL_PATH);
    ensureDir(GIT_DEPLOY_PATH);

    console.log('\n3. Deploying TRAE skill...');
    const traeTemplate = path.join(PLATFORMS_DIR, 'trae', 'SKILL.md');
    const traeContent = mergeSkillTemplate(traeTemplate, coreFiles);
    writeMergedSkill(traeContent, path.join(TRAE_SKILL_PATH, 'SKILL.md'));

    console.log('\n4. Deploying OpenClaw skill...');
    const openclawTemplate = path.join(PLATFORMS_DIR, 'openclaw', 'SKILL.md');
    const openclawContent = mergeSkillTemplate(openclawTemplate, coreFiles);
    writeMergedSkill(openclawContent, path.join(OPENCLAW_SKILL_PATH, 'SKILL.md'));

    console.log('\n5. Creating Git deploy structure...');
    writeMergedSkill(openclawContent, path.join(GIT_DEPLOY_PATH, 'SKILL.md'));

    console.log('\n6. Checking config file...');
    let config;
    if (fs.existsSync(CONFIG_PATH)) {
        const content = fs.readFileSync(CONFIG_PATH, 'utf-8').trim();
        if (content) {
            try {
                config = JSON.parse(content);
                console.log(`Config file exists: ${CONFIG_PATH}`);
                console.log(`  - Obsidian Vault: ${config.vault_path || 'not set'}`);
                console.log(`  - Daily Trigger Time: ${config.daily_trigger_time || 'not set'}`);
            } catch (e) {
                console.log(`Config file is invalid: ${CONFIG_PATH}`);
                config = null;
            }
        } else {
            console.log(`Config file is empty: ${CONFIG_PATH}`);
            config = null;
        }
    }
    
    if (!config) {
        console.log('  Creating default config...');
        ensureDir(path.dirname(CONFIG_PATH));
        config = {
            vault_path: path.join(os.homedir(), 'Obsidian', 'Vault'),
            template_path: '',
            daily_trigger_time: '18:00',
            output_format: 'markdown',
            platforms: {
                trae: { enabled: true, skill_path: TRAE_SKILL_PATH },
                openclaw: { enabled: true, skill_path: OPENCLAW_SKILL_PATH }
            },
            field_mapping: {
                keywords: '今日关键词',
                mood: '情绪状态',
                workload: '工作强度',
                projects: '今日完成事项-项目类',
                clients: '今日完成事项-客户类',
                content: '今日完成事项-内容创作',
                learning: '今日完成事项-学习',
                key_progress: '关键进展',
                problems: '问题&卡点',
                ideas: '新想法/灵感',
                data: '数据',
                related_projects: '关联项目',
                summary: '今日总结'
            }
        };
        fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
        console.log(`  Created: ${CONFIG_PATH}`);
    }

    console.log('\n=== Deployment Complete ===');
    console.log('\nDeployed paths:');
    console.log(`  TRAE:          ${TRAE_SKILL_PATH}`);
    console.log(`  OpenClaw:      ${OPENCLAW_SKILL_PATH}`);
    console.log(`  Git Deploy:    ${GIT_DEPLOY_PATH}`);
    console.log(`  Config:        ${CONFIG_PATH}`);

    console.log('\nTo use in OpenClaw:');
    console.log('  1. Restart OpenClaw gateway: openclaw gateway restart');
    console.log('  2. Trigger manually: /skill obsidian-daily-log');
    console.log('  3. Set auto-trigger: The skill will guide you to set up cron');

    console.log('\nTo deploy via Git:');
    console.log('  1. Push the deploy/ directory to your Git repository');
    console.log('  2. Install in OpenClaw: openclaw skills install <repo-url>');
}

deploy();
