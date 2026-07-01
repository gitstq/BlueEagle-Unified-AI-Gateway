/**
 * 蓝鹰AI网关 - Node.js 调用示例
 * BlueEagle AI Gateway - Node.js Usage Example
 *
 * 官网: https://ahg.codes
 */

const OpenAI = require('openai');

// ==================== 配置 | Configuration ====================
const API_KEY = 'YOUR_API_KEY';   // 从 https://ahg.codes 获取
const BASE_URL = 'https://ahg.codes/v1';

// ==================== 初始化客户端 | Initialize Client ====================
const client = new OpenAI({ apiKey: API_KEY, baseURL: BASE_URL });

// ==================== 1. 基础对话 | Basic Chat ====================
async function basicChat() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Explain quantum computing in simple terms.' }
    ],
    temperature: 0.7,
    max_tokens: 800
  });
  console.log('🤖 GPT-4o:', response.choices[0].message.content);
}

// ==================== 2. 流式输出 | Streaming ====================
async function streamingChat() {
  const stream = await client.chat.completions.create({
    model: 'claude-3-5-sonnet-20241022',
    messages: [{ role: 'user', content: 'Write a haiku about AI.' }],
    stream: true,
    max_tokens: 500
  });

  process.stdout.write('🤖 Claude: ');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) process.stdout.write(content);
  }
  process.stdout.write('\n');
}

// ==================== 3. 异步批量调用 | Batch Calls ====================
async function batchCalls() {
  const prompts = [
    { model: 'gpt-4o', prompt: 'What is 2+2?' },
    { model: 'gemini-1.5-pro-latest', prompt: 'What is the speed of light?' },
  ];

  const promises = prompts.map(({ model, prompt }) =>
    client.chat.completions.create({
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200
    }).then(res => ({ model, answer: res.choices[0].message.content }))
      .catch(err => ({ model, error: err.message }))
  );

  const results = await Promise.all(promises);
  results.forEach(r => {
    if (r.error) console.log(`❌ ${r.model}: ${r.error}`);
    else console.log(`✅ ${r.model}: ${r.answer}`);
  });
}

// ==================== 4. 带重试的调用 | Retry Logic ====================
async function callWithRetry(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === maxRetries - 1) throw err;
      console.log(`⚠️ Retry ${i + 1}/${maxRetries}...`);
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
}

// ==================== 主程序 | Main ====================
async function main() {
  console.log('='.repeat(50));
  console.log('BlueEagle AI Gateway - Node.js Examples');
  console.log('='.repeat(50));

  console.log('\n[1/4] Basic Chat...');
  await basicChat();

  console.log('\n[2/4] Streaming Chat...');
  await streamingChat();

  console.log('\n[3/4] Batch Calls...');
  await batchCalls();

  console.log('\n[4/4] Call with Retry...');
  const result = await callWithRetry(() =>
    client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: 'Hello!' }],
      max_tokens: 50
    })
  );
  console.log('🤖 Retry Result:', result.choices[0].message.content);

  console.log('\n' + '='.repeat(50));
  console.log('All examples completed!');
  console.log('='.repeat(50));
}

main().catch(console.error);
