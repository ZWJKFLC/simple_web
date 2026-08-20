import fs from 'fs';
import path from 'path';

// dev 启动时从 token_mod_hardhat 部署产物同步合约地址到前端
// 生成 src/chaininfo/deployed.json，chaininfo.js 自动合并 —— 重新部署后重启前端即自动更新
const DEPLOY_ROOT = '/root/learn/github/token_mod_hardhat/deployments';

function readJson(p) {
    try {
        return JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch {
        return null;
    }
}

function buildDeployed() {
    const out = {
        97: { pi: '', tool: '', usdt: '' },
        56: { pi: '', tool: '', usdt: '' },
        31337: { pi: '', tool: '', usdt: '' },
    };
    // v2 代理地址：优先 per-network 部署文件（bsctest/bsc 脚本直接写），回退 all.json
    const piFile = readJson(path.join(DEPLOY_ROOT, 'bnbtest', 'Pi260809_vuln.json'))
        || readJson(path.join(DEPLOY_ROOT, 'bnbtest', 'Pi260809.json'));
    if (piFile && piFile.address) {
        out[97].pi = piFile.address;
    } else {
        const all = readJson(path.join(DEPLOY_ROOT, 'all.json'));
        if (all && all['97']) {
            const v = all['97'].Pi260809_vuln || all['97'].Pi260809;
            if (v && v.address) out[97].pi = v.address;
        }
    }
    // 工具合约 / FakeUSDT：从 per-network 部署文件读（all.json 不包含）
    const tool = readJson(path.join(DEPLOY_ROOT, 'bnbtest', 'Pi260809_vuln_tool.json'));
    if (tool && tool.address) out[97].tool = tool.address;
    const usdt = readJson(path.join(DEPLOY_ROOT, 'bnbtest', 'FakeUSDT.json'));
    if (usdt && usdt.address) out[97].usdt = usdt.address;
    // dev（本地）地址，存在则同步
    const devPi = readJson(path.join(DEPLOY_ROOT, 'dev', 'Pi260809_vuln.json'))
        || readJson(path.join(DEPLOY_ROOT, 'dev', 'Pi260809.json'));
    if (devPi && devPi.address) out[31337].pi = devPi.address;
    const devTool = readJson(path.join(DEPLOY_ROOT, 'dev', 'Pi260809_vuln_tool.json'));
    if (devTool && devTool.address) out[31337].tool = devTool.address;
    return out;
}

export default function syncAllJsonPlugin() {
    return {
        name: 'sync-alljson-plugin',
        apply: 'serve', // 只在开发模式运行
        configureServer() {
            const localPath = path.resolve('./src/chaininfo/deployed.json');
            try {
                const data = JSON.stringify(buildDeployed(), null, 2);
                fs.writeFileSync(localPath, data);
                console.log('[sync-alljson-plugin] 已同步部署地址到 src/chaininfo/deployed.json');
            } catch (err) {
                console.error('[sync-alljson-plugin] 同步失败:', err);
            }
        },
    };
}
