const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = import.meta.env.VITE_DEEPSEEK_API_URL;
const DEEPSEEK_MODEL = import.meta.env.VITE_DEEPSEEK_MODEL || 'deepseek-chat';

export async function generateDivinationReading(question, cards) {
    if (!DEEPSEEK_API_KEY) {
        console.error('API Key not configured. Please set VITE_DEEPSEEK_API_KEY in .env.local');
        throw new Error('API Key not configured');
    }

    const cardNames = cards.map(card => `${card.nameZh}(${card.name})`).join('、');
    const cardMeanings = cards.map(card => `${card.nameZh}: 正位-${card.meaningUpright}, 逆位-${card.meaningReversed}`).join('\n');

    const prompt = `你是一位神秘的塔罗牌占卜师。用户提出了一个关于生活和命运的问题，你需要基于抽到的三张塔罗牌为他们进行占卜和解读。

用户的问题: "${question}"

抽到的三张牌:
${cardMeanings}

请基于这三张牌的含义、它们之间的关系以及用户的具体问题，提供一个深入、富有洞察力且具有灵性的占卜解读。解读应该：
1. 分别解读每一张牌在用户问题背景下的含义
2. 分析三张牌之间的互动和关系
3. 给出针对用户问题的具体建议和启示
4. 语言要神秘、优美、富有哲理性

请用中文进行回答，回答长度为300-500字。`;

    try {
        const response = await fetch(`${DEEPSEEK_API_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: DEEPSEEK_MODEL,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response status:', response.status);
            console.error('Response text:', errorText);
            let errorMessage = response.statusText;
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.error?.message || errorText;
            } catch (e) {
                errorMessage = errorText;
            }
            throw new Error(`API Error (${response.status}): ${errorMessage}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Failed to generate reading:', error);
        throw error;
    }
}
