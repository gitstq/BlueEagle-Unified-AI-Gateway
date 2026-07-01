"""
蓝鹰AI网关 - Python 调用示例
BlueEagle AI Gateway - Python Usage Example

官网: https://ahg.codes
"""

from openai import OpenAI

# ==================== 配置 | Configuration ====================
API_KEY = "YOUR_API_KEY"  # 从 https://ahg.codes 获取
BASE_URL = "https://ahg.codes/v1"

# ==================== 初始化客户端 | Initialize Client ====================
client = OpenAI(api_key=API_KEY, base_url=BASE_URL)

# ==================== 1. 基础对话 | Basic Chat ====================
def basic_chat():
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "What is the capital of France?"}
        ],
        temperature=0.7,
        max_tokens=500
    )
    print("🤖 GPT-4o:", response.choices[0].message.content)

# ==================== 2. 流式输出 | Streaming ====================
def streaming_chat():
    stream = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[{"role": "user", "content": "Write a short poem about technology."}],
        stream=True,
        max_tokens=800
    )
    print("🤖 Claude 3.5 Sonnet: ", end="", flush=True)
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()

# ==================== 3. 多轮对话 | Multi-turn Chat ====================
def multi_turn_chat():
    messages = [
        {"role": "system", "content": "You are a professional coding assistant."},
        {"role": "user", "content": "How do I reverse a list in Python?"},
    ]

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        temperature=0.5
    )
    reply = response.choices[0].message.content
    print("🤖 Assistant:", reply)

    # 继续对话 | Continue conversation
    messages.append({"role": "assistant", "content": reply})
    messages.append({"role": "user", "content": "What about using a stack?"})

    response2 = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages
    )
    print("🤖 Assistant:", response2.choices[0].message.content)

# ==================== 4. 指定模型调用 | Different Models ====================
def call_different_models():
    models = [
        ("gpt-4o", "OpenAI GPT-4o"),
        ("claude-3-5-sonnet-20241022", "Anthropic Claude 3.5 Sonnet"),
        ("gemini-1.5-pro-latest", "Google Gemini 1.5 Pro"),
    ]

    for model_id, model_name in models:
        try:
            response = client.chat.completions.create(
                model=model_id,
                messages=[{"role": "user", "content": "Say hello in one word."}],
                max_tokens=10
            )
            print(f"✅ {model_name}: {response.choices[0].message.content}")
        except Exception as e:
            print(f"❌ {model_name}: {e}")

# ==================== 主程序 | Main ====================
if __name__ == "__main__":
    print("=" * 50)
    print("BlueEagle AI Gateway - Python Examples")
    print("=" * 50)

    print("\n[1/4] Basic Chat...")
    basic_chat()

    print("\n[2/4] Streaming Chat...")
    streaming_chat()

    print("\n[3/4] Multi-turn Chat...")
    multi_turn_chat()

    print("\n[4/4] Different Models...")
    call_different_models()

    print("\n" + "=" * 50)
    print("All examples completed!")
    print("=" * 50)
