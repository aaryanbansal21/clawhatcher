export type ModelType = 'gpt-4' | 'claude-3-opus' | 'gemini-pro';
export type MessagingChannel = 'telegram' | 'discord';
export type InstanceStatus = 'provisioning' | 'active' | 'terminated' | 'error';

export interface User {
  id: string; // UUID
  email: string;
  credit_balance: number; // In cents or tokens (tbd, usually cents is safer)
  created_at: string;
}

export interface InstanceConfig {
  model: ModelType;
  channel: MessagingChannel;
  size: 's-1vcpu-1gb' | 's-2vcpu-2gb' | 's-4vcpu-8gb'; // DigitalOcean slug
}

export interface Instance {
  id: string; // UUID
  user_id: string;
  droplet_id: number; // DigitalOcean ID
  status: InstanceStatus;
  config: InstanceConfig;
  ip_address?: string;
  created_at: string;
}

export interface Transaction {
  id: string; // UUID
  user_id: string;
  type: 'credit' | 'debit';
  amount: number; // Positive integer
  description: string;
  timestamp: string;
}
