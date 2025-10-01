import type { Resident, Guest, ScheduledEvent, Sale, FinancialRecord } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const residents: Resident[] = [
  { id: 'res-1', name: 'Budi Santoso', age: 78, roomNumber: 'A101', emergencyContact: '081234567890', medicalInfo: 'High blood pressure', profileImage: PlaceHolderImages[0] },
  { id: 'res-2', name: 'Siti Aminah', age: 82, roomNumber: 'A102', emergencyContact: '081234567891', medicalInfo: 'Diabetes Type 2', profileImage: PlaceHolderImages[1] },
  { id: 'res-3', name: 'Eko Prasetyo', age: 10, roomNumber: 'C201', emergencyContact: '081234567892', medicalInfo: 'Asthma', profileImage: PlaceHolderImages[2] },
  { id: 'res-4', name: 'Putri Lestari', age: 8, roomNumber: 'C202', emergencyContact: '081234567893', medicalInfo: 'None', profileImage: PlaceHolderImages[3] },
  { id: 'res-5', name: 'Agus Wijaya', age: 65, roomNumber: 'B105', emergencyContact: '081234567894', medicalInfo: 'Arthritis', profileImage: PlaceHolderImages[4] },
];

export const guests: Guest[] = [
  { id: 'gst-1', name: 'Charity Foundation', visitDate: new Date('2024-07-20'), purpose: 'Donation', contact: 'contact@charity.org', notes: 'Bringing donations of clothes and food for the children.' },
  { id: 'gst-2', name: 'Local University Students', visitDate: new Date('2024-07-22'), purpose: 'Social Activity', contact: 'student.union@uni.ac.id' },
  { id: 'gst-3', name: 'Mr. & Mrs. Hartono', visitDate: new Date('2024-07-25'), purpose: 'Family Visit', contact: '089876543210', notes: 'Visiting their grandmother, Siti Aminah. Requested a wheelchair accessible area.' },
  { id: 'gst-4', name: 'Corporate Volunteers', visitDate: new Date('2024-08-01'), purpose: 'Volunteering', contact: 'csr@company.com' },
];

export const scheduledEvents: ScheduledEvent[] = [
  { id: 'evt-1', title: 'Donation from Charity Foundation', date: new Date('2024-07-20'), visitorName: 'Charity Foundation', purpose: 'Donation', notes: 'Bringing donations of clothes and food for the children.' },
  { id: 'evt-2', title: 'Social Activity with University Students', date: new Date('2024-07-22'), visitorName: 'Local University Students', purpose: 'Social Activity' },
  { id: 'evt-3', title: 'Visit from Hartono Family', date: new Date('2024-07-25'), visitorName: 'Mr. & Mrs. Hartono', purpose: 'Family Visit', notes: 'Visiting their grandmother, Siti Aminah. Requested a wheelchair accessible area.' },
  { id: 'evt-4', title: 'Volunteering Day', date: new Date('2024-08-01'), visitorName: 'Corporate Volunteers', purpose: 'Volunteering' },
  { id: 'evt-5', title: 'Music Performance', date: new Date('2024-08-05'), visitorName: 'Local Music School', purpose: 'Entertainment' },
];

export const sales: Sale[] = [
  { id: 'sale-1', product: 'Hand-made Crafts', date: new Date('2024-07-15'), amount: 500000, customer: 'Local Market' },
  { id: 'sale-2', product: 'Baked Goods', date: new Date('2024-07-16'), amount: 750000, customer: 'Community Bake Sale' },
  { id: 'sale-3', product: 'Paintings', date: new Date('2024-07-18'), amount: 1200000, customer: 'Art Exhibition' },
  { id: 'sale-4', product: 'Hand-made Crafts', date: new Date('2024-07-21'), amount: 650000, customer: 'Online Store' },
];

export const financialRecords: FinancialRecord[] = [
  { id: 'fin-1', type: 'income', category: 'Donation', description: 'Monthly donation from benefactor', amount: 5000000, date: new Date('2024-07-01') },
  { id: 'fin-2', type: 'expense', category: 'Utilities', description: 'Electricity and water bill', amount: 1500000, date: new Date('2024-07-05') },
  { id: 'fin-3', type: 'expense', category: 'Food', description: 'Weekly groceries', amount: 2000000, date: new Date('2024-07-08') },
  { id: 'fin-4', type: 'income', category: 'Sales', description: 'Sales from hand-made crafts', amount: 500000, date: new Date('2024-07-15') },
  { id: 'fin-5', type: 'expense', category: 'Medical', description: 'Purchase of medications', amount: 750000, date: new Date('2024-07-17') },
  { id: 'fin-6', type: 'income', category: 'Sales', description: 'Sales from bake sale', amount: 750000, date: new Date('2024-07-16') },
];
