import { NextResponse } from 'next/server';
import { Tiktoken } from 'tiktoken/lite';
import cl100k_base from 'tiktoken/encoders/cl100k_base.json';

// Initialize tokenizer
// We verify token usage for OpenAI models mainly.
// For MVP, we'll implement OpenAI proxying logic.

export async function POST(request: Request) {
    try {
        // 1. Auth Check (Simplistic for MVP)
        // The bot should send a secret key.
        const authHeader = request.headers.get('Authorization');
        if (!authHeader) { // In real app, verify against DB
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { messages, model, temperature } = body;

        if (!messages || !model) {
            return NextResponse.json({ error: 'Missing messages or model' }, { status: 400 });
        }

        // 2. Calculate Input Tokens
        // Note: In edge runtime, loading tiktoken might be tricky. 
        // Usually we'd map cl100k_base. But let's assume standard Node runtime for now.
        // We will do a rough estimation or use a lightweight approach if `tiktoken` fails in certain envs.

        // Quick estimation for demo if tiktoken setup is complex:
        // const inputTokenCount = JSON.stringify(messages).length / 4; 

        // Doing it properly:
        // const enc = new Tiktoken(cl100k_base);
        // const inputTokenCount = enc.encode(JSON.stringify(messages)).length;
        // enc.free();

        // 3. Check User Balance (Mock)
        // const user = await getUser(authHeader);
        // if (user.balance < inputTokenCount) return error...

        // 4. Forward to Provider (OpenAI)
        const openaiKey = process.env.OPENAI_API_KEY;
        if (!openaiKey) {
            return NextResponse.json({ error: 'Server misconfigured (OPENAI_KEY)' }, { status: 500 });
        }

        const upstreamResponse = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openaiKey}`
            },
            body: JSON.stringify({
                model,
                messages,
                temperature
            })
        });

        if (!upstreamResponse.ok) {
            const error = await upstreamResponse.text();
            return NextResponse.json({ error: `Upstream error: ${error}` }, { status: upstreamResponse.status });
        }

        const data = await upstreamResponse.json();

        // 5. Calculate Output Tokens & Total Cost
        const usage = data.usage; // OpenAI returns usage!
        const totalTokens = usage.total_tokens;

        // 6. Deduct from DB
        // await deductCredits(userId, totalTokens);

        return NextResponse.json(data);

    } catch (error: any) {
        console.error('Proxy error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
