<div align="center">

<img src="https://img.shields.io/badge/BlueEagle-AI%20Gateway-0066FF?style=for-the-badge&logo=cloudsmith&logoColor=white" alt="BlueEagle AI Gateway">

<h1>蓝鹰AI网关 | BlueEagle AI Gateway</h1>

<p><strong>全球顶尖大模型统一API网关 —— 一站式接入所有主流AI模型</strong></p>
<p><em>Universal API Gateway for Top-Tier AI Models — One-Stop Access to All Leading LLMs</em></p>

<p>
  <img src="https://img.shields.io/badge/充值比例-1:1-00C853?style=flat-square&logo=cashapp&logoColor=white" alt="1:1 Recharge">
  <img src="https://img.shields.io/badge/消耗倍率-0.09x-FF6D00?style=flat-square&logo=fire&logoColor=white" alt="0.09x Rate">
  <img src="https://img.shields.io/badge/原生官方号池-100%25-2979FF?style=flat-square&logo=shield&logoColor=white" alt="Official Pool">
  <img src="https://img.shields.io/badge/兼容OpenAI-零迁移-00BCD4?style=flat-square&logo=openai&logoColor=white" alt="OpenAI Compatible">
</p>

<p>
  <a href="https://ahg.codes"><img src="https://img.shields.io/badge/官方网站-ahg.codes-0066FF?style=flat-square&logo=google-chrome&logoColor=white" alt="Website"></a>
  <a href="https://ahg.codes"><img src="https://img.shields.io/badge/免费测试-注册即送额度-FFD600?style=flat-square&logo=gift&logoColor=black" alt="Free Trial"></a>
</p>

---

</div>

## 📌 Slogan

> **「1元 = 1美元额度，仅需官方9%成本，触达全球顶尖AI」**
>
> *"1 CNY = 1 USD Credit, Access World-Class AI at Just 9% Official Cost"*

---

## 🎯 项目简介 | Introduction

**蓝鹰AI网关（BlueEagle AI Gateway）** 是专为开发者和企业打造的高性能AI大模型统一接入平台。我们提供 **100%原生官方号池**，无掺假、无共享账号、无二次中转，确保您获得与官方一致的质量与稳定性。

通过蓝鹰，您只需 **1元人民币** 即可获得 **1美元官方额度**，且消耗倍率仅为 **0.09x**（官方定价的9%）。这意味着：

- 官方 $10 的调用成本 → 蓝鹰仅需 **¥0.9**
- 官方 $100 的调用成本 → 蓝鹰仅需 **¥9**
- 额度**永久有效**，不清零、不过期

**BlueEagle AI Gateway** is a high-performance unified AI model access platform built for developers and enterprises. We provide **100% native official account pools** — no fake accounts, no shared accounts, no secondary relay. Enjoy official-grade quality and stability at a fraction of the cost.

---

## ✨ 核心优势 | Core Advantages

| 优势 | 说明 | Advantage | Description |
|:---|:---|:---|:---|
| 💰 **1:1 充值** | 充1元 = 1美元官方额度 | **1:1 Recharge** | 1 CNY = 1 USD official credit |
| 🔥 **0.09x 倍率** | 仅为官方定价的9%，极致性价比 | **0.09x Rate** | Only 9% of official pricing |
| 🛡️ **原生号池** | 100%官方账号，无掺假/共享/中转 | **Native Pool** | 100% official accounts, zero compromise |
| ⚡ **智能负载** | 多账号负载均衡 + 毫秒级故障切换 | **Smart Load Balance** | Multi-account LB + ms-level failover |
| 🔄 **零迁移** | 完全兼容OpenAI接口规范 | **Zero Migration** | Fully OpenAI API compatible |
| 🎁 **免费测试** | 注册即送测试额度 | **Free Trial** | Test credits upon registration |
| ♾️ **永不过期** | 额度永久有效，按量计费 | **Never Expires** | Pay-as-you-go, credits never expire |

---

## 📋 支持模型 | Supported Models

| 厂商 | 模型系列 | 状态 | Provider | Model Series | Status |
|:---|:---|:---:|:---|:---|:---:|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo 全系列 | ✅ 已支持 | **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-3.5-Turbo | ✅ Available |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku 全系列 | ✅ 已支持 | **Anthropic** | Claude 3.5 Sonnet, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku | ✅ Available |
| **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra 全系列 | ✅ 已支持 | **Google** | Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini Ultra | ✅ Available |
| **Antigravity** | Antigravity 全系列 | ✅ 已支持 | **Antigravity** | Antigravity Series | ✅ Available |
| **DeepSeek** | DeepSeek-V3, DeepSeek-R1, DeepSeek-Coder | 🚀 即将上线 | **DeepSeek** | DeepSeek-V3, DeepSeek-R1, DeepSeek-Coder | 🚀 Coming Soon |
| **Alibaba** | 通义千问 Qwen-Max, Qwen-Plus, Qwen-Turbo | 🚀 即将上线 | **Alibaba** | Qwen-Max, Qwen-Plus, Qwen-Turbo | 🚀 Coming Soon |
| **Meta** | Llama 3, Llama 3.1 全系列 | 🚀 即将上线 | **Meta** | Llama 3, Llama 3.1 Series | 🚀 Coming Soon |

---

## 🚀 快速开始 | Quick Start

### 基础配置 | Base Configuration

```
Base URL: https://ahg.codes/v1
API Key:  在官网 https://ahg.codes 注册获取
```

### cURL 示例 | cURL Example

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello, BlueEagle!"}
    ]
  }'
```

### Python 示例 | Python Example

```python
from openai import OpenAI

# 初始化客户端 | Initialize client
client = OpenAI(
    api_key="YOUR_API_KEY",      # 从官网获取 | Get from https://ahg.codes
    base_url="https://ahg.codes/v1"
)

# 发起对话 | Start chat
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Explain quantum computing in simple terms"}
    ],
    temperature=0.7,
    max_tokens=2000
)

print(response.choices[0].message.content)
```

### Node.js 示例 | Node.js Example

```javascript
const OpenAI = require('openai');

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',        // 从官网获取 | Get from https://ahg.codes
  baseUrl: 'https://ahg.codes/v1'
});

async function chat() {
  const response = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Write a haiku about AI gateways' }
    ],
    temperature: 0.8,
    max_tokens: 500
  });

  console.log(response.choices[0].message.content);
}

chat();
```

### 流式输出 | Streaming

```python
from openai import OpenAI

client = OpenAI(api_key="YOUR_API_KEY", base_url="https://ahg.codes/v1")

stream = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Tell me a story"}],
    stream=True,
)

for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="")
```

---

## 💰 充值与计费 | Pricing

### 计费公式 | Pricing Formula

```
实际扣费 = 官方定价 × 0.09 × 汇率
Actual Charge = Official Price × 0.09 × Exchange Rate
```

> 由于充值比例为 **1:1**（1元=1美元额度），实际人民币成本 = 官方美元定价 × 0.09

### 成本对比示例 | Cost Comparison

| 场景 | 官方成本 | 蓝鹰成本 | 节省比例 |
|:---|---:|---:|:---|
| GPT-4o 输入 1M tokens | ~$5.00 | ~¥0.45 | **91%** |
| GPT-4o 输出 1M tokens | ~$15.00 | ~¥1.35 | **91%** |
| Claude 3.5 Sonnet 输入 1M tokens | ~$3.00 | ~¥0.27 | **91%** |
| Gemini 1.5 Pro 输入 1M tokens | ~$3.50 | ~¥0.32 | **91%** |
| 月度调用 $500 | $500 | ¥45 | **91%** |

### 充值方式 | Recharge Methods

- 💳 支付宝 / 微信支付 / 银联
- 💳 对公转账（企业用户）
- 💳 USDT（加密货币）

---

## ⚔️ 竞品对比 | Competitor Comparison

| 特性 | 蓝鹰AI网关 | 其他中转站A | 其他中转站B | 官方直连 |
|:---|:---:|:---:|:---:|:---:|
| **充值比例** | 1:1 | 1:0.8 | 1:0.9 | - |
| **消耗倍率** | **0.09x** | 0.15x | 0.12x | 1.0x |
| **原生官方号池** | ✅ 100% | ❌ 共享池 | ⚠️ 混合池 | ✅ 100% |
| **无二次中转** | ✅ | ❌ | ❌ | ✅ |
| **智能负载均衡** | ✅ | ❌ | ❌ | - |
| **毫秒级故障切换** | ✅ | ❌ | ❌ | - |
| **额度有效期** | ♾️ 永久 | 1年 | 6个月 | - |
| **免费测试额度** | ✅ 注册即送 | ❌ | ⚠️ 限量 | ✅ 少量 |
| **OpenAI兼容** | ✅ 100% | ✅ 90% | ✅ 85% | ✅ 100% |

---

## 🏗️ 架构优势 | Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        您的应用层                            │
│                      Your Application                        │
└────────────────────────┬────────────────────────────────────┘
                         │ OpenAI Compatible API
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    蓝鹰AI网关 (BlueEagle)                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │ 智能路由引擎 │  │ 负载均衡器   │  │ 毫秒级故障切换       │  │
│  │   Router    │  │    LB       │  │   Failover          │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │ Native Official Accounts
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
    ┌─────────┐    ┌──────────┐    ┌──────────┐
    │  OpenAI │    │ Anthropic│    │  Google  │
    │  GPT-4o │    │ Claude   │    │  Gemini  │
    └─────────┘    └──────────┘    └──────────┘
```

---

## 📞 联系与支持 | Contact & Support

- 🌐 **官方网站**: [https://ahg.codes](https://ahg.codes)
- 💬 **在线客服**: 官网右下角在线客服
- 📧 **商务合作**: 请通过官网联系
- 🐛 **问题反馈**: 提交 GitHub Issue

---

## ⚠️ 免责声明 | Disclaimer

1. 蓝鹰AI网关仅作为官方API的聚合与分发平台，不拥有、不训练、不修改任何底层大模型。
2. 所有AI生成内容均由各官方模型提供商负责，蓝鹰不对生成内容的准确性、合法性负责。
3. 用户应遵守各模型提供商的使用条款及相关法律法规，不得用于违法违规用途。
4. 价格与模型支持列表可能随官方调整而变化，请以官网最新信息为准。
5. 本仓库仅供技术展示与接口文档说明，最终服务条款以官方网站为准。

---

<div align="center">

**⭐ 如果这个项目对您有帮助，请给我们一个Star！**

**⭐ If this project helps you, please give us a Star!**

<a href="https://ahg.codes"><img src="https://img.shields.io/badge/立即开始-ahg.codes-0066FF?style=for-the-badge&logo=rocket&logoColor=white" alt="Get Started"></a>

</div>
