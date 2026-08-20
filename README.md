# simple_web —— Pi260809 triggerVuln 简易触发页面

参考 `251227_pi/251227_pi_web` 的 React + Vite + ethers 技术栈，去掉 wagmi/路由等，保留最小功能：连接钱包 → 填合约地址 → 输入 perMille → 一键触发 `triggerVuln(perMille)`。

## 功能

- 连接钱包（MetaMask，`window.ethereum` + ethers `BrowserProvider`）
- 输入 Pi 合约地址（Pi260809_vuln 代理）与工具合约地址（Pi260809_vuln_tool）
- 加载合约信息：`pair`、`specialAddr2`（收益地址）、`specialAddr3`（触发地址）、`feeBP`、池子 Pi/WBNB 余额
- 输入 `perMille`（0-1000，0 = 默认只掏千分之一，1000 = 全掏）调用工具合约的 `triggerVuln`
- 显示交易哈希、确认状态与交易后的池子余额

## 本地使用

1. 启动本地 hardhat 节点（token_mod_hardhat 项目，无 fork 配置）：

   ```
   pnpm hardhat node --config /tmp/kilo/hh.node.config.js
   ```

2. MetaMask 添加自定义网络：RPC `http://localhost:8545`，Chain ID `31337`，货币符号 `ETH`

3. 启动本页面：

   ```
   pnpm install
   pnpm dev
   # http://localhost:10801
   ```

4. 部署/升级出 `Pi260809_vuln` 并部署工具合约 `Pi260809_vuln_tool(代理地址, router地址)`（见 token_mod_hardhat `scripts/Pi/proxy/vuln/upgrade_to_vuln.js` 与 `scripts/Pi/proxy/vuln/pi_upgrade_attack.js`），把两个合约地址填入页面

5. 用 `specialAddr3` 对应的私钥导入 MetaMask 并切换网络，输入千分比点击触发（其余地址调用会被权限拦截）

## 说明

- 触发权限：合约内 `require(tx.origin == specialAddr3)`，非 specialAddr3 调用会 revert
- 收益地址：换出的 WBNB 转到 `specialAddr2`
- 本地演示：先用 deploy/upgrade 脚本完成 v2 部署与升级（或用 `PI_ADDR`/`ROUTER_ADDRESS` 环境变量运行 `scripts/Pi/proxy/vuln/pi_upgrade_attack.js` 完成部署与攻击），再把两个合约地址填入页面
