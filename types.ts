import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: 'white' | 'navy' | 'gray';
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}