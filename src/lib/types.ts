import type { ImagePlaceholder } from './placeholder-images';

export type Resident = {
  id: string;
  name: string;
  age: number;
  roomNumber: string;
  emergencyContact: string;
  medicalInfo: string;
  profileImage: ImagePlaceholder;
};

export type Guest = {
  id: string;
  name: string;
  visitDate: Date;
  purpose: string;
  contact: string;
  notes?: string;
};

export type ScheduledEvent = {
  id: string;
  title: string;
  date: Date;
  visitorName: string;
  purpose: string;
  notes?: string;
};

export type Sale = {
  id: string;
  product: string;
  date: Date;
  amount: number;
  customer: string;
};

export type FinancialRecord = {
  id: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  date: Date;
};
