import { NextResponse } from 'next/server';
import { createDroplet } from '@/utils/deploy';
import { InstanceConfig } from '@/types';

// TODO: protect this route with NextAuth
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { config, userId } = body;

        // Basic validation
        if (!config || !userId) {
            return NextResponse.json({ error: 'Missing config or userId' }, { status: 400 });
        }

        const dropledResponse = await createDroplet(config as InstanceConfig, userId);

        return NextResponse.json({
            success: true,
            droplet: dropledResponse
        });

    } catch (error: any) {
        console.error('Deployment error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
