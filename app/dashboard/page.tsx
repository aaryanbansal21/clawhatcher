'use client';

import { useState } from 'react';
import { ModelType, MessagingChannel, InstanceConfig } from '@/types';

export default function Dashboard() {
    const [isDeploying, setIsDeploying] = useState(false);
    const [config, setConfig] = useState<InstanceConfig>({
        model: 'gpt-4',
        channel: 'telegram',
        size: 's-1vcpu-1gb'
    });
    const [logs, setLogs] = useState<string[]>([]);

    const handleDeploy = async () => {
        setIsDeploying(true);
        setLogs(prev => [...prev, 'Initiating deployment...']);

        try {
            // Mock user ID for now
            const userId = 'mock-user-id';

            const response = await fetch('/api/deploy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ config, userId }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Deployment failed');
            }

            setLogs(prev => [...prev, `Success! Droplet created: ${data.droplet.droplet.name}`]);
            setLogs(prev => [...prev, `IP Address will be available shortly.`]);

        } catch (error: any) {
            setLogs(prev => [...prev, `Error: ${error.message}`]);
        } finally {
            setIsDeploying(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 border-b border-gray-800 pb-6">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Antigravity // Dashboard
                    </h1>
                    <p className="text-gray-400 mt-2">Provision autonomous OpenClaw agents on dedicated VPS infrastructure.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Configuration Panel */}
                    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-xl">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-green-400"></span>
                            Configuration
                        </h2>

                        <div className="space-y-6">
                            {/* Model Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">AI Model</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {(['gpt-4', 'claude-3-opus', 'gemini-pro'] as ModelType[]).map((m) => (
                                        <button
                                            key={m}
                                            onClick={() => setConfig({ ...config, model: m })}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${config.model === m
                                                    ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                                                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                                }`}
                                        >
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Messaging Channel */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Messaging Platform</label>
                                <div className="flex gap-4">
                                    {(['telegram', 'discord'] as MessagingChannel[]).map((c) => (
                                        <label key={c} className="flex items-center gap-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${config.channel === c ? 'border-blue-500' : 'border-gray-500'
                                                }`}>
                                                {config.channel === c && <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />}
                                            </div>
                                            <span className="capitalize text-gray-300 group-hover:text-white">{c}</span>
                                            <input
                                                type="radio"
                                                name="channel"
                                                className="hidden"
                                                checked={config.channel === c}
                                                onChange={() => setConfig({ ...config, channel: c })}
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Instance Size */}
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">VPS Size</label>
                                <select
                                    value={config.size}
                                    onChange={(e) => setConfig({ ...config, size: e.target.value as any })}
                                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                >
                                    <option value="s-1vcpu-1gb">Basic (1 vCPU, 1GB RAM) - $6/mo</option>
                                    <option value="s-2vcpu-2gb">Standard (2 vCPU, 2GB RAM) - $12/mo</option>
                                    <option value="s-4vcpu-8gb">Pro (4 vCPU, 8GB RAM) - $24/mo</option>
                                </select>
                            </div>

                            <button
                                onClick={handleDeploy}
                                disabled={isDeploying}
                                className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${isDeploying
                                        ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                                        : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-blue-500/25'
                                    }`}
                            >
                                {isDeploying ? 'Provisioning Droplet...' : 'Launch Agent 🚀'}
                            </button>
                        </div>
                    </div>

                    {/* Status & Logs */}
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                        <h2 className="text-xl font-semibold mb-6 text-gray-300">Deployment Logs</h2>
                        <div className="bg-black rounded-lg p-4 h-[400px] overflow-y-auto font-mono text-sm border border-gray-800">
                            {logs.length === 0 ? (
                                <span className="text-gray-600">Waiting for command...</span>
                            ) : (
                                logs.map((log, i) => (
                                    <div key={i} className="mb-2 border-b border-gray-900 pb-1 last:border-0">
                                        <span className="text-green-500 mr-2">➜</span>
                                        <span className="text-gray-300">{log}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
