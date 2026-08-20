// 按 chainId 内置的已部署合约地址
// dev 启动时由 js/vite.plugins.sync-alljson.js 从 token_mod_hardhat/deployments 同步到
// ./chaininfo/deployed.json —— 重新部署后重启前端即自动更新；手动输入可覆盖。
import deployed from './chaininfo/deployed.json'

export const CHAININFO = {
    97: {
        name: 'BSC 测试网',
        pi: deployed[97]?.pi || '',
        tool: deployed[97]?.tool || '',
        usdt: deployed[97]?.usdt || '',
    },
    56: {
        name: 'BSC 主网',
        pi: deployed[56]?.pi || '',
        tool: deployed[56]?.tool || '',
        usdt: deployed[56]?.usdt || '',
    },
    31337: {
        name: '本地 hardhat',
        pi: deployed[31337]?.pi || '',
        tool: deployed[31337]?.tool || '',
        usdt: deployed[31337]?.usdt || '',
    },
}
