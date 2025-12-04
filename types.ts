import { LucideIcon } from 'lucide-react';

export interface LinkItem {
  id: string;
  label: string;
  url: string;
  icon: LucideIcon;
  isSpecial?: boolean; // For "Salvar Contato" or highlighted links
  action?: () => void; // Custom action instead of URL navigation
}

export interface ProfileData {
  name: string;
  subtitle: string;
  avatarUrl: string;
}
