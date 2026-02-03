export type ModelType = 'gpt-4' | 'claude-3-opus' | 'gemini-pro';

export type MessagingChannel = 'telegram' | 'discord';

export type InstanceSize = 's-1vcpu-1gb' | 's-2vcpu-2gb' | 's-4vcpu-8gb';

export interface InstanceConfig {
  model: ModelType;
  channel: MessagingChannel;
  size: InstanceSize;
}

export interface User {
  id: string;
  email: string;
  balance: number;
  created_at: string;
}

export interface DeploymentLog {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'error';
}
