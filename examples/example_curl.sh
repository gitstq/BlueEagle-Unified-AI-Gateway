#!/bin/bash
# =================================================================
# 蓝鹰AI网关 - cURL 调用示例
# BlueEagle AI Gateway - cURL Usage Examples
#
# 官网: https://ahg.codes
# =================================================================

API_KEY="YOUR_API_KEY"  # 从 https://ahg.codes 获取
BASE_URL="https://ahg.codes/v1"

echo "=========================================="
echo "BlueEagle AI Gateway - cURL Examples"
echo "=========================================="

# ------------------- 1. 基础对话 | Basic Chat -------------------
echo -e "\n[1/4] Basic Chat with GPT-4o..."
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "What is the capital of Japan?"}
    ],
    "temperature": 0.7,
    "max_tokens": 200
  }' | python3 -m json.tool 2>/dev/null || cat

# ------------------- 2. 流式输出 | Streaming -------------------
echo -e "\n[2/4] Streaming with Claude..."
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-3-5-sonnet-20241022",
    "messages": [{"role": "user", "content": "Count from 1 to 5"}],
    "stream": true,
    "max_tokens": 100
  }'

echo -e "\n"

# ------------------- 3. 多轮对话 | Multi-turn -------------------
echo -e "\n[3/4] Multi-turn conversation..."
curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "system", "content": "You are a coding expert."},
      {"role": "user", "content": "How to sort a list in Python?"},
      {"role": "assistant", "content": "Use the sort() method or sorted() function."},
      {"role": "user", "content": "Which one is faster?"}
    ],
    "max_tokens": 300
  }' | python3 -m json.tool 2>/dev/null || cat

# ------------------- 4. 列出可用模型 | List Models -------------------
echo -e "\n[4/4] List available models..."
curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null | head -n 30 || cat

echo -e "\n=========================================="
echo "All cURL examples completed!"
echo "=========================================="
