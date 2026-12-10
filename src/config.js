// 作业三 · 配置（公开信息，可以提交到 GitHub）
// ⚠ 这里只能放「项目码」。下载密钥、任何 API key 都不能写进前端代码。
window.CONFIG = {
  LAB: 'https://attention-lab-production.up.railway.app',  // 课程大模型代理所在的服务器
  PROJECT: '7G6ZVR',      // 6 位项目码（公开）
  VERSION: 'v2',          // 版本标签：v1 / v2；调试可用 dev
  TEMPERATURE: 0.3,       // 0–1.5：越低越稳定，知识题建议 0.2–0.5
  MAX_TOKENS: 2000,       // 单次回答上限（≤ 2000）
  KEEP_TURNS: 6,          // 多轮对话只把最近 6 轮发给模型
  // 原课件（飞书）分享链接：把 PDF 传到飞书云空间后，把链接填到对应周次
  // 例：1: 'https://xxx.feishu.cn/file/xxxx'，W1–W4 共用一个链接就填 4 次
  COURSE_LINKS: {},
};
