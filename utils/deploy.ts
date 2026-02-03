import { InstanceConfig } from '@/types';

const DO_API_URL = 'https://api.digitalocean.com/v2';
// TODO: Replacewith  actual OpenClaw repo
const OPENCLAW_REPO = 'https://github.com/user/OpenClaw.git';

export async function createDroplet(config: InstanceConfig, userId: string): Promise<any> {
    const token = process.env.DO_TOKEN;
    if (!token) {
        throw new Error('DO_TOKEN environment variable is not set');
    }

    const userData = generateUserData(config, userId);

    const payload = {
        name: `openclaw-${config.model}-${Date.now()}`,
        region: 'nyc1', // Default region
        size: config.size,
        image: 'ubuntu-22-04-x64',
        ssh_keys: null, // User can add SSH keys if needed, for now null
        backups: false,
        ipv6: false,
        user_data: userData,
        tags: ['openclaw', `user:${userId}`]
    };

    const response = await fetch(`${DO_API_URL}/droplets`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Failed to create droplet: ${response.statusText} - ${errorBody}`);
    }

    return response.json();
}

export function generateUserData(config: InstanceConfig, userId: string): string {
    // Determine proxy URL - in production this should be the Vercel deployment URL
    // For now we assume an env var or default to a placeholder
    const proxyUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    // Cloud-init script
    return `#cloud-config
package_update: true
package_upgrade: true

packages:
  - docker.io
  - git

runcmd:
  - echo "Setting up OpenClaw..."
  - git clone ${OPENCLAW_REPO} /opt/openclaw
  - cd /opt/openclaw
  # Create .env file for the bot
  - echo "MODEL=${config.model}" >> .env
  - echo "CHANNEL=${config.channel}" >> .env
  - echo "PROXY_URL=${proxyUrl}/api/proxy" >> .env
  - echo "USER_ID=${userId}" >> .env
  # We need a secret to authenticate with the proxy. 
  # Ideally, we inject a generated token here.
  # For this MVP, we will rely on IP whitelisting or a shared secret injection?
  # Let's assume we inject a temporal API Key for the user.
  - echo "PROXY_API_KEY=needs_generation_logic" >> .env 
  
  # Start the bot (assuming docker-compose or simple docker run)
  # - docker build -t openclaw .
  # - docker run -d --env-file .env openclaw
  - echo "OpenClaw setup complete."
`;
}
