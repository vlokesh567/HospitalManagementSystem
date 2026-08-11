export interface Hospital {
  id: string;
  name: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  logo?: string;
  subscription: Subscription;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  patientCount: number;
  doctorCount: number;
  revenue: number;
}

export interface Subscription {
  plan: 'free' | 'starter' | 'professional' | 'enterprise';
  startDate: string;
  endDate: string;
  amount: number;
  status: 'active' | 'expired' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  hospitalId?: string;
  status: 'active' | 'inactive';
}

export type Role = 'super_admin' | 'hospital_admin' | 'receptionist' | 'doctor' | 'nurse' | 'pharmacist' | 'lab_technician' | 'accountant' | 'hr_manager' | 'patient';

export interface Patient {
  id: string;
  patientId: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email?: string;
  address: string;
  bloodGroup?: string;
  allergies?: string[];
  chronicDiseases?: string[];
  emergencyContact: { name: string; phone: string; relation: string };
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  registrationDate: string;
  lastVisit?: string;
  status: 'active' | 'inactive';
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  phone: string;
  email: string;
  qualification: string;
  experience: number;
  consultationFee: number;
  availableDays: string[];
  availableTimeSlots: string[];
  status: 'available' | 'on_leave' | 'busy';
  patientCount: number;
  rating: number;
  avatar?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  type: 'consultation' | 'follow_up' | 'emergency' | 'walk_in';
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  reason: string;
  notes?: string;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  doctorCount: number;
  nurseCount: number;
  description: string;
  status: 'active' | 'inactive';
  revenue: number;
}

export interface Bed {
  id: string;
  bedNumber: string;
  ward: string;
  room: string;
  type: 'general' | 'semi_private' | 'private' | 'icu' | 'emergency';
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientId?: string;
  patientName?: string;
  admissionDate?: string;
  rate: number;
}

export interface Ward {
  id: string;
  name: string;
  totalBeds: number;
  occupiedBeds: number;
  floors: number;
  department: string;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  unitPrice: number;
  mrp: number;
  supplier: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'expired';
  reorderLevel: number;
}

export interface LabTest {
  id: string;
  name: string;
  category: string;
  price: number;
  sampleType: string;
  turnaroundTime: string;
  normalRange: string;
  description: string;
  status: 'active' | 'inactive';
}

export interface LabOrder {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  testNames: string[];
  orderDate: string;
  status: 'pending' | 'sample_collected' | 'processing' | 'completed' | 'reviewed';
  result?: string;
  reportUrl?: string;
}

export interface RadiologyOrder {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  type: 'xray' | 'mri' | 'ct_scan' | 'ultrasound';
  bodyPart: string;
  scheduledDate: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'reviewed';
  finding?: string;
}

export interface Bill {
  id: string;
  billNumber: string;
  patientId: string;
  patientName: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paidAmount: number;
  dueAmount: number;
  status: 'pending' | 'partial' | 'paid' | 'overdue' | 'refunded';
  createdAt: string;
  dueDate: string;
  paymentMethod?: string;
}

export interface BillItem {
  description: string;
  category: 'consultation' | 'lab' | 'pharmacy' | 'admission' | 'procedure' | 'other';
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Insurance {
  id: string;
  providerName: string;
  policyNumber: string;
  patientId: string;
  patientName: string;
  coverageAmount: number;
  usedAmount: number;
  validFrom: string;
  validUntil: string;
  status: 'active' | 'expired' | 'pending_claim' | 'claimed';
  claimsCount: number;
}

export interface Claim {
  id: string;
  insuranceId: string;
  patientId: string;
  patientName: string;
  billId: string;
  amount: number;
  submittedDate: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid';
  remarks?: string;
}

export interface Surgery {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  procedureName: string;
  otNumber: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  preOpNotes?: string;
  postOpNotes?: string;
}

export interface Ambulance {
  id: string;
  vehicleNumber: string;
  type: 'basic' | 'advanced';
  driverName: string;
  driverPhone: string;
  status: 'available' | 'dispatched' | 'maintenance';
  currentLocation?: string;
  lastTripDate?: string;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  joiningDate: string;
  salary: number;
  status: 'active' | 'on_leave' | 'terminated';
  attendance: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  supplier: string;
  reorderLevel: number;
  lastOrdered: string;
  expiryDate?: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  read: boolean;
  module: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'prescription' | 'report' | 'insurance' | 'consent' | 'other';
  patientId: string;
  patientName: string;
  uploadedBy: string;
  uploadedAt: string;
  fileSize: string;
  fileType: string;
}
