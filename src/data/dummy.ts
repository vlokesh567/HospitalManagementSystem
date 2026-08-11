import type {
  Hospital, Doctor, Patient, Appointment, Department, Bed, Ward,
  Medicine, LabTest, LabOrder, RadiologyOrder, Bill, Insurance, Claim,
  Surgery, Ambulance, Employee, InventoryItem, Notification, AuditLog,
  Document, User,
} from '@/types';

// ─── Super Admin / Hospital Data ─────────────────────────────────────────────
export const hospitals: Hospital[] = [
  { id: '1', name: 'City General Hospital', slug: 'city-general', address: '123 Medical Lane', city: 'Mumbai', state: 'Maharashtra', phone: '+91 22 2345 6789', email: 'info@citygeneral.in', status: 'active', createdAt: '2024-01-15', patientCount: 12450, doctorCount: 85, revenue: 4500000, subscription: { plan: 'enterprise', startDate: '2025-01-01', endDate: '2026-01-01', amount: 99999, status: 'active' } },
  { id: '2', name: 'Sunrise Medical Center', slug: 'sunrise-medical', address: '45 Health Avenue', city: 'Delhi', state: 'Delhi', phone: '+91 11 3456 7890', email: 'contact@sunrise.in', status: 'active', createdAt: '2024-03-20', patientCount: 8200, doctorCount: 52, revenue: 2800000, subscription: { plan: 'professional', startDate: '2025-02-01', endDate: '2026-02-01', amount: 49999, status: 'active' } },
  { id: '3', name: 'Green Valley Clinic', slug: 'green-valley', address: '78 Park Road', city: 'Bangalore', state: 'Karnataka', phone: '+91 80 4567 8901', email: 'hello@greenvalley.in', status: 'active', createdAt: '2024-06-10', patientCount: 3400, doctorCount: 18, revenue: 850000, subscription: { plan: 'starter', startDate: '2025-03-01', endDate: '2026-03-01', amount: 19999, status: 'active' } },
  { id: '4', name: 'Lifeline Nursing Home', slug: 'lifeline', address: '22 Care Street', city: 'Chennai', state: 'Tamil Nadu', phone: '+91 44 5678 9012', email: 'admin@lifeline.in', status: 'suspended', createdAt: '2024-02-28', patientCount: 1900, doctorCount: 12, revenue: 420000, subscription: { plan: 'starter', startDate: '2024-06-01', endDate: '2025-06-01', amount: 19999, status: 'expired' } },
  { id: '5', name: 'Metro Dental Care', slug: 'metro-dental', address: '5 Smile Plaza', city: 'Hyderabad', state: 'Telangana', phone: '+91 40 6789 0123', email: 'info@metrodental.in', status: 'active', createdAt: '2024-08-05', patientCount: 5600, doctorCount: 25, revenue: 1200000, subscription: { plan: 'professional', startDate: '2025-04-01', endDate: '2026-04-01', amount: 49999, status: 'active' } },
];

// ─── Users / Auth ────────────────────────────────────────────────────────────
export const currentUser: User = {
  id: 'u1',
  name: 'Dr. Rajesh Kumar',
  email: 'rajesh@citygeneral.in',
  role: 'hospital_admin',
  phone: '+91 98765 43210',
  hospitalId: '1',
  status: 'active',
  avatar: '',
};

// ─── Departments ─────────────────────────────────────────────────────────────
export const departments: Department[] = [
  { id: '1', name: 'Cardiology', head: 'Dr. Priya Sharma', doctorCount: 8, nurseCount: 12, description: 'Heart and cardiovascular system', status: 'active', revenue: 980000 },
  { id: '2', name: 'Orthopedics', head: 'Dr. Amit Patel', doctorCount: 6, nurseCount: 10, description: 'Bones, joints, and muscles', status: 'active', revenue: 750000 },
  { id: '3', name: 'Neurology', head: 'Dr. Sneha Reddy', doctorCount: 5, nurseCount: 8, description: 'Brain and nervous system', status: 'active', revenue: 620000 },
  { id: '4', name: 'Pediatrics', head: 'Dr. Meera Singh', doctorCount: 7, nurseCount: 14, description: 'Children healthcare', status: 'active', revenue: 540000 },
  { id: '5', name: 'Dermatology', head: 'Dr. Arjun Mehta', doctorCount: 4, nurseCount: 6, description: 'Skin, hair, and nails', status: 'active', revenue: 380000 },
  { id: '6', name: 'General Medicine', head: 'Dr. Kavita Nair', doctorCount: 10, nurseCount: 16, description: 'General healthcare', status: 'active', revenue: 1100000 },
  { id: '7', name: 'Ophthalmology', head: 'Dr. Suresh Iyer', doctorCount: 3, nurseCount: 5, description: 'Eye care', status: 'active', revenue: 290000 },
  { id: '8', name: 'ENT', head: 'Dr. Deepak Gupta', doctorCount: 4, nurseCount: 6, description: 'Ear, nose, and throat', status: 'active', revenue: 310000 },
  { id: '9', name: 'Gynecology', head: 'Dr. Anjali Desai', doctorCount: 5, nurseCount: 10, description: 'Women health', status: 'active', revenue: 470000 },
  { id: '10', name: 'Radiology', head: 'Dr. Vikram Joshi', doctorCount: 3, nurseCount: 4, description: 'Medical imaging', status: 'active', revenue: 520000 },
];

// ─── Doctors ─────────────────────────────────────────────────────────────────
export const doctors: Doctor[] = [
  { id: '1', name: 'Dr. Priya Sharma', specialization: 'Cardiologist', department: 'Cardiology', phone: '+91 98001 11111', email: 'priya@citygeneral.in', qualification: 'MD, DM Cardiology', experience: 15, consultationFee: 1500, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00'], status: 'available', patientCount: 320, rating: 4.8 },
  { id: '2', name: 'Dr. Amit Patel', specialization: 'Orthopedic Surgeon', department: 'Orthopedics', phone: '+91 98001 22222', email: 'amit@citygeneral.in', qualification: 'MS Ortho, Fellowship', experience: 12, consultationFee: 1200, availableDays: ['Mon', 'Wed', 'Fri'], availableTimeSlots: ['10:00', '11:00', '14:00', '16:00'], status: 'available', patientCount: 280, rating: 4.7 },
  { id: '3', name: 'Dr. Sneha Reddy', specialization: 'Neurologist', department: 'Neurology', phone: '+91 98001 33333', email: 'sneha@citygeneral.in', qualification: 'MD, DM Neurology', experience: 10, consultationFee: 1800, availableDays: ['Tue', 'Thu', 'Sat'], availableTimeSlots: ['09:00', '10:00', '11:00', '15:00'], status: 'busy', patientCount: 195, rating: 4.9 },
  { id: '4', name: 'Dr. Meera Singh', specialization: 'Pediatrician', department: 'Pediatrics', phone: '+91 98001 44444', email: 'meera@citygeneral.in', qualification: 'MD Pediatrics', experience: 8, consultationFee: 800, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], availableTimeSlots: ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00'], status: 'available', patientCount: 410, rating: 4.6 },
  { id: '5', name: 'Dr. Arjun Mehta', specialization: 'Dermatologist', department: 'Dermatology', phone: '+91 98001 55555', email: 'arjun@citygeneral.in', qualification: 'MD Dermatology', experience: 7, consultationFee: 1000, availableDays: ['Mon', 'Wed', 'Fri'], availableTimeSlots: ['10:00', '11:00', '15:00', '16:00'], status: 'available', patientCount: 220, rating: 4.5 },
  { id: '6', name: 'Dr. Kavita Nair', specialization: 'General Physician', department: 'General Medicine', phone: '+91 98001 66666', email: 'kavita@citygeneral.in', qualification: 'MD Internal Medicine', experience: 20, consultationFee: 600, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], availableTimeSlots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'], status: 'available', patientCount: 520, rating: 4.8 },
  { id: '7', name: 'Dr. Suresh Iyer', specialization: 'Ophthalmologist', department: 'Ophthalmology', phone: '+91 98001 77777', email: 'suresh@citygeneral.in', qualification: 'MS Ophthalmology', experience: 18, consultationFee: 1100, availableDays: ['Mon', 'Tue', 'Thu'], availableTimeSlots: ['09:00', '10:00', '11:00', '14:00'], status: 'on_leave', patientCount: 150, rating: 4.7 },
  { id: '8', name: 'Dr. Deepak Gupta', specialization: 'ENT Specialist', department: 'ENT', phone: '+91 98001 88888', email: 'deepak@citygeneral.in', qualification: 'MS ENT', experience: 11, consultationFee: 900, availableDays: ['Tue', 'Wed', 'Fri', 'Sat'], availableTimeSlots: ['10:00', '11:00', '14:00', '15:00'], status: 'available', patientCount: 175, rating: 4.4 },
  { id: '9', name: 'Dr. Anjali Desai', specialization: 'Gynecologist', department: 'Gynecology', phone: '+91 98001 99999', email: 'anjali@citygeneral.in', qualification: 'MS OB-GYN', experience: 14, consultationFee: 1300, availableDays: ['Mon', 'Wed', 'Thu', 'Fri'], availableTimeSlots: ['09:00', '10:00', '11:00', '15:00', '16:00'], status: 'available', patientCount: 340, rating: 4.9 },
  { id: '10', name: 'Dr. Vikram Joshi', specialization: 'Radiologist', department: 'Radiology', phone: '+91 98001 00000', email: 'vikram@citygeneral.in', qualification: 'MD Radiology', experience: 9, consultationFee: 1400, availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], availableTimeSlots: ['09:00', '10:00', '11:00', '14:00', '15:00'], status: 'available', patientCount: 280, rating: 4.6 },
];

// ─── Patients ────────────────────────────────────────────────────────────────
export const patients: Patient[] = [
  { id: '1', patientId: 'P-2024-001', name: 'Rahul Verma', age: 45, gender: 'male', phone: '+91 99001 10001', email: 'rahul.verma@email.com', address: '15 MG Road, Mumbai', bloodGroup: 'B+', allergies: ['Penicillin'], chronicDiseases: ['Hypertension'], emergencyContact: { name: 'Sunita Verma', phone: '+91 99001 10002', relation: 'Wife' }, insuranceProvider: 'Star Health', insurancePolicyNumber: 'SH-45231', registrationDate: '2024-01-20', lastVisit: '2025-06-10', status: 'active' },
  { id: '2', patientId: 'P-2024-002', name: 'Aisha Khan', age: 32, gender: 'female', phone: '+91 99001 20001', email: 'aisha.k@email.com', address: '28 Nehru Nagar, Delhi', bloodGroup: 'A+', allergies: [], chronicDiseases: ['Diabetes'], emergencyContact: { name: 'Mohammed Khan', phone: '+91 99001 20002', relation: 'Father' }, registrationDate: '2024-02-15', lastVisit: '2025-06-12', status: 'active' },
  { id: '3', patientId: 'P-2024-003', name: 'Suresh Menon', age: 67, gender: 'male', phone: '+91 99001 30001', address: '5 Lakshmi Layout, Bangalore', bloodGroup: 'O-', allergies: ['Aspirin', 'Sulfa drugs'], chronicDiseases: ['Heart Disease', 'Diabetes'], emergencyContact: { name: 'Lakshmi Menon', phone: '+91 99001 30002', relation: 'Wife' }, insuranceProvider: 'ICICI Lombard', insurancePolicyNumber: 'IL-78432', registrationDate: '2024-01-10', lastVisit: '2025-06-08', status: 'active' },
  { id: '4', patientId: 'P-2024-004', name: 'Priyanka Joshi', age: 28, gender: 'female', phone: '+91 99001 40001', email: 'priyanka.j@email.com', address: '9 Civil Lines, Chennai', bloodGroup: 'AB+', allergies: [], emergencyContact: { name: 'Vikram Joshi', phone: '+91 99001 40002', relation: 'Brother' }, registrationDate: '2024-03-05', lastVisit: '2025-05-20', status: 'active' },
  { id: '5', patientId: 'P-2024-005', name: 'Ravi Shankar', age: 55, gender: 'male', phone: '+91 99001 50001', address: '33 Anna Salai, Chennai', bloodGroup: 'A-', allergies: ['Codeine'], chronicDiseases: ['Asthma'], emergencyContact: { name: 'Geeta Shankar', phone: '+91 99001 50002', relation: 'Wife' }, registrationDate: '2024-04-12', lastVisit: '2025-06-14', status: 'active' },
  { id: '6', patientId: 'P-2024-006', name: 'Fatima Begum', age: 41, gender: 'female', phone: '+91 99001 60001', email: 'fatima.b@email.com', address: '12 Abids Road, Hyderabad', bloodGroup: 'B-', allergies: ['Ibuprofen'], emergencyContact: { name: 'Ahmed Begum', phone: '+91 99001 60002', relation: 'Husband' }, registrationDate: '2024-05-20', lastVisit: '2025-06-11', status: 'active' },
  { id: '7', patientId: 'P-2024-007', name: 'Vikash Singh', age: 8, gender: 'male', phone: '+91 99001 70001', address: '7 Janpath, Delhi', bloodGroup: 'O+', allergies: [], emergencyContact: { name: 'Ritu Singh', phone: '+91 99001 70002', relation: 'Mother' }, registrationDate: '2024-06-01', lastVisit: '2025-06-13', status: 'active' },
  { id: '8', patientId: 'P-2024-008', name: 'Meena Devi', age: 38, gender: 'female', phone: '+91 99001 80001', email: 'meena.d@email.com', address: '41 Station Road, Pune', bloodGroup: 'A+', allergies: ['Latex'], chronicDiseases: ['Thyroid'], emergencyContact: { name: 'Ramesh Devi', phone: '+91 99001 80002', relation: 'Husband' }, insuranceProvider: 'Bajaj Allianz', insurancePolicyNumber: 'BA-91234', registrationDate: '2024-07-15', lastVisit: '2025-06-09', status: 'active' },
  { id: '9', patientId: 'P-2024-009', name: 'Anand Krishnan', age: 72, gender: 'male', phone: '+91 99001 90001', address: '19 T Nagar, Chennai', bloodGroup: 'AB-', allergies: ['Codeine', 'Penicillin'], chronicDiseases: ['COPD', 'Hypertension', 'Diabetes'], emergencyContact: { name: 'Vasantha Krishnan', phone: '+91 99001 90002', relation: 'Wife' }, insuranceProvider: 'HDFC Ergo', insurancePolicyNumber: 'HE-34567', registrationDate: '2024-01-05', lastVisit: '2025-06-14', status: 'active' },
  { id: '10', patientId: 'P-2024-010', name: 'Neha Agarwal', age: 25, gender: 'female', phone: '+91 99001 10101', email: 'neha.a@email.com', address: '6 Park Street, Kolkata', bloodGroup: 'B+', allergies: [], emergencyContact: { name: 'Sanjay Agarwal', phone: '+91 99001 10102', relation: 'Father' }, registrationDate: '2024-08-20', lastVisit: '2025-05-30', status: 'active' },
];

// ─── Appointments ────────────────────────────────────────────────────────────
export const appointments: Appointment[] = [
  { id: '1', patientId: '1', patientName: 'Rahul Verma', doctorId: '1', doctorName: 'Dr. Priya Sharma', department: 'Cardiology', date: '2025-06-17', time: '09:00', type: 'consultation', status: 'scheduled', reason: 'Chest pain follow-up' },
  { id: '2', patientId: '2', patientName: 'Aisha Khan', doctorId: '6', doctorName: 'Dr. Kavita Nair', department: 'General Medicine', date: '2025-06-17', time: '10:00', type: 'follow_up', status: 'confirmed', reason: 'Diabetes management review' },
  { id: '3', patientId: '3', patientName: 'Suresh Menon', doctorId: '1', doctorName: 'Dr. Priya Sharma', department: 'Cardiology', date: '2025-06-17', time: '11:00', type: 'consultation', status: 'in_progress', reason: 'Post-surgery check-up' },
  { id: '4', patientId: '4', patientName: 'Priyanka Joshi', doctorId: '5', doctorName: 'Dr. Arjun Mehta', department: 'Dermatology', date: '2025-06-17', time: '14:00', type: 'consultation', status: 'scheduled', reason: 'Skin allergy consultation' },
  { id: '5', patientId: '5', patientName: 'Ravi Shankar', doctorId: '4', doctorName: 'Dr. Meera Singh', department: 'Pediatrics', date: '2025-06-17', time: '15:00', type: 'walk_in', status: 'scheduled', reason: 'Vaccination for child' },
  { id: '6', patientId: '6', patientName: 'Fatima Begum', doctorId: '9', doctorName: 'Dr. Anjali Desai', department: 'Gynecology', date: '2025-06-17', time: '10:30', type: 'consultation', status: 'completed', reason: 'Regular check-up' },
  { id: '7', patientId: '7', patientName: 'Vikash Singh', doctorId: '3', doctorName: 'Dr. Sneha Reddy', department: 'Neurology', date: '2025-06-18', time: '09:00', type: 'consultation', status: 'scheduled', reason: 'Headache evaluation' },
  { id: '8', patientId: '8', patientName: 'Meena Devi', doctorId: '6', doctorName: 'Dr. Kavita Nair', department: 'General Medicine', date: '2025-06-18', time: '11:00', type: 'follow_up', status: 'scheduled', reason: 'Thyroid level check' },
  { id: '9', patientId: '9', patientName: 'Anand Krishnan', doctorId: '2', doctorName: 'Dr. Amit Patel', department: 'Orthopedics', date: '2025-06-17', time: '16:00', type: 'consultation', status: 'scheduled', reason: 'Joint pain consultation' },
  { id: '10', patientId: '10', patientName: 'Neha Agarwal', doctorId: '8', doctorName: 'Dr. Deepak Gupta', department: 'ENT', date: '2025-06-18', time: '14:00', type: 'consultation', status: 'cancelled', reason: 'Ear infection' },
];

// ─── Beds & Wards ───────────────────────────────────────────────────────────
export const wards: Ward[] = [
  { id: '1', name: 'General Ward A', totalBeds: 30, occupiedBeds: 22, floors: 1, department: 'General Medicine' },
  { id: '2', name: 'General Ward B', totalBeds: 25, occupiedBeds: 18, floors: 1, department: 'Surgery' },
  { id: '3', name: 'ICU', totalBeds: 12, occupiedBeds: 10, floors: 1, department: 'Critical Care' },
  { id: '4', name: 'Cardiac ICU', totalBeds: 8, occupiedBeds: 6, floors: 1, department: 'Cardiology' },
  { id: '5', name: 'Pediatric Ward', totalBeds: 20, occupiedBeds: 12, floors: 1, department: 'Pediatrics' },
  { id: '6', name: 'Maternity Ward', totalBeds: 15, occupiedBeds: 9, floors: 1, department: 'Gynecology' },
  { id: '7', name: 'Surgical Ward', totalBeds: 25, occupiedBeds: 20, floors: 2, department: 'Surgery' },
  { id: '8', name: 'Private Rooms', totalBeds: 20, occupiedBeds: 14, floors: 2, department: 'General' },
];

export const beds: Bed[] = Array.from({ length: 60 }, (_, i) => {
  const wardsList = ['General Ward A', 'ICU', 'Pediatric Ward', 'Surgical Ward', 'Private Rooms'];
  const types: Bed['type'][] = ['general', 'icu', 'general', 'general', 'private'];
  const statuses: Bed['status'][] = ['available', 'occupied', 'occupied', 'maintenance'];
  const wardIdx = i % wardsList.length;
  const ward = wardsList[wardIdx];
  const type = types[wardIdx];
  const status = statuses[Math.floor(Math.random() * 3)];
  return {
    id: `b${i + 1}`,
    bedNumber: `${ward.charAt(0)}${String(i + 1).padStart(3, '0')}`,
    ward,
    room: `R-${Math.floor(i / 4) + 1}`,
    type,
    status,
    patientId: status === 'occupied' ? patients[i % patients.length].id : undefined,
    patientName: status === 'occupied' ? patients[i % patients.length].name : undefined,
    admissionDate: status === 'occupied' ? '2025-06-10' : undefined,
    rate: type === 'icu' ? 8000 : type === 'private' ? 5000 : 1500,
  };
});

// ─── Pharmacy / Medicines ────────────────────────────────────────────────────
export const medicines: Medicine[] = [
  { id: '1', name: 'Paracetamol 500mg', genericName: 'Acetaminophen', category: 'Analgesic', manufacturer: 'Cipla', batchNumber: 'B240101', expiryDate: '2026-12-31', quantity: 500, unitPrice: 2, mrp: 3.5, supplier: 'MedSupply Co.', status: 'in_stock', reorderLevel: 100 },
  { id: '2', name: 'Amoxicillin 250mg', genericName: 'Amoxicillin', category: 'Antibiotic', manufacturer: 'Sun Pharma', batchNumber: 'B240205', expiryDate: '2026-08-15', quantity: 200, unitPrice: 8, mrp: 12, supplier: 'PharmaDist Ltd.', status: 'in_stock', reorderLevel: 50 },
  { id: '3', name: 'Metformin 500mg', genericName: 'Metformin HCl', category: 'Antidiabetic', manufacturer: 'Dr. Reddy\'s', batchNumber: 'B240312', expiryDate: '2026-06-30', quantity: 30, unitPrice: 5, mrp: 8, supplier: 'MedSupply Co.', status: 'low_stock', reorderLevel: 50 },
  { id: '4', name: 'Amlodipine 5mg', genericName: 'Amlodipine Besylate', category: 'Antihypertensive', manufacturer: 'Zydus', batchNumber: 'B240401', expiryDate: '2026-11-20', quantity: 150, unitPrice: 6, mrp: 9.5, supplier: 'HealthLine Pharma', status: 'in_stock', reorderLevel: 40 },
  { id: '5', name: 'Omeprazole 20mg', genericName: 'Omeprazole', category: 'Antacid', manufacturer: 'Alkem', batchNumber: 'B240515', expiryDate: '2026-09-10', quantity: 0, unitPrice: 4, mrp: 7, supplier: 'PharmaDist Ltd.', status: 'out_of_stock', reorderLevel: 60 },
  { id: '6', name: 'Cetirizine 10mg', genericName: 'Cetirizine HCl', category: 'Antihistamine', manufacturer: 'Cipla', batchNumber: 'B240601', expiryDate: '2026-07-01', quantity: 400, unitPrice: 3, mrp: 5, supplier: 'MedSupply Co.', status: 'in_stock', reorderLevel: 80 },
  { id: '7', name: 'Pantoprazole 40mg', genericName: 'Pantoprazole', category: 'Antacid', manufacturer: 'Lupin', batchNumber: 'B240710', expiryDate: '2025-03-01', quantity: 25, unitPrice: 7, mrp: 11, supplier: 'HealthLine Pharma', status: 'expired', reorderLevel: 40 },
  { id: '8', name: 'Azithromycin 500mg', genericName: 'Azithromycin', category: 'Antibiotic', manufacturer: 'Sun Pharma', batchNumber: 'B240805', expiryDate: '2026-10-15', quantity: 180, unitPrice: 15, mrp: 22, supplier: 'PharmaDist Ltd.', status: 'in_stock', reorderLevel: 30 },
];

// ─── Lab Tests & Orders ─────────────────────────────────────────────────────
export const labTests: LabTest[] = [
  { id: '1', name: 'Complete Blood Count (CBC)', category: 'Hematology', price: 500, sampleType: 'Blood', turnaroundTime: '4 hours', normalRange: 'WBC: 4000-11000, RBC: 4.5-5.5', description: 'Measures blood components', status: 'active' },
  { id: '2', name: 'Lipid Profile', category: 'Biochemistry', price: 800, sampleType: 'Blood', turnaroundTime: '6 hours', normalRange: 'Total Cholesterol: <200', description: 'Measures cholesterol levels', status: 'active' },
  { id: '3', name: 'Blood Sugar (Fasting)', category: 'Biochemistry', price: 200, sampleType: 'Blood', turnaroundTime: '2 hours', normalRange: '70-100 mg/dL', description: 'Fasting blood glucose test', status: 'active' },
  { id: '4', name: 'Thyroid Profile (TSH, T3, T4)', category: 'Endocrinology', price: 1200, sampleType: 'Blood', turnaroundTime: '8 hours', normalRange: 'TSH: 0.4-4.0', description: 'Thyroid function test', status: 'active' },
  { id: '5', name: 'Urinalysis', category: 'Pathology', price: 300, sampleType: 'Urine', turnaroundTime: '2 hours', normalRange: 'pH: 4.5-8.0', description: 'Complete urine examination', status: 'active' },
  { id: '6', name: 'Liver Function Test (LFT)', category: 'Biochemistry', price: 900, sampleType: 'Blood', turnaroundTime: '6 hours', normalRange: 'SGOT: 5-40', description: 'Measures liver enzymes', status: 'active' },
  { id: '7', name: 'HbA1c', category: 'Endocrinology', price: 700, sampleType: 'Blood', turnaroundTime: '24 hours', normalRange: '<5.7%', description: 'Glycated hemoglobin test', status: 'active' },
  { id: '8', name: 'X-Ray Chest', category: 'Radiology', price: 600, sampleType: 'N/A', turnaroundTime: '2 hours', normalRange: 'No abnormalities', description: 'Chest X-ray PA view', status: 'active' },
];

export const labOrders: LabOrder[] = [
  { id: 'LO-001', patientId: '1', patientName: 'Rahul Verma', doctorName: 'Dr. Priya Sharma', testNames: ['CBC', 'Lipid Profile', 'Blood Sugar (Fasting)'], orderDate: '2025-06-17', status: 'completed', result: 'All values within normal range' },
  { id: 'LO-002', patientId: '2', patientName: 'Aisha Khan', doctorName: 'Dr. Kavita Nair', testNames: ['HbA1c', 'Blood Sugar (Fasting)'], orderDate: '2025-06-17', status: 'processing' },
  { id: 'LO-003', patientId: '3', patientName: 'Suresh Menon', doctorName: 'Dr. Priya Sharma', testNames: ['CBC', 'LFT', 'Thyroid Profile'], orderDate: '2025-06-16', status: 'sample_collected' },
  { id: 'LO-004', patientId: '5', patientName: 'Ravi Shankar', doctorName: 'Dr. Meera Singh', testNames: ['Urinalysis'], orderDate: '2025-06-17', status: 'pending' },
  { id: 'LO-005', patientId: '8', patientName: 'Meena Devi', doctorName: 'Dr. Kavita Nair', testNames: ['Thyroid Profile'], orderDate: '2025-06-15', status: 'completed', result: 'TSH slightly elevated' },
  { id: 'LO-006', patientId: '9', patientName: 'Anand Krishnan', doctorName: 'Dr. Priya Sharma', testNames: ['CBC', 'Lipid Profile', 'Blood Sugar (Fasting)', 'LFT'], orderDate: '2025-06-16', status: 'reviewed', result: 'Lipids elevated, blood sugar borderline' },
];

// ─── Radiology ──────────────────────────────────────────────────────────────
export const radiologyOrders: RadiologyOrder[] = [
  { id: 'RO-001', patientId: '1', patientName: 'Rahul Verma', doctorName: 'Dr. Priya Sharma', type: 'xray', bodyPart: 'Chest', scheduledDate: '2025-06-17', status: 'completed', finding: 'No acute findings' },
  { id: 'RO-002', patientId: '3', patientName: 'Suresh Menon', doctorName: 'Dr. Amit Patel', type: 'mri', bodyPart: 'Knee Left', scheduledDate: '2025-06-18', status: 'scheduled' },
  { id: 'RO-003', patientId: '9', patientName: 'Anand Krishnan', doctorName: 'Dr. Sneha Reddy', type: 'ct_scan', bodyPart: 'Brain', scheduledDate: '2025-06-17', status: 'in_progress' },
  { id: 'RO-004', patientId: '6', patientName: 'Fatima Begum', doctorName: 'Dr. Anjali Desai', type: 'ultrasound', bodyPart: 'Abdomen', scheduledDate: '2025-06-19', status: 'scheduled' },
  { id: 'RO-005', patientId: '4', patientName: 'Priyanka Joshi', doctorName: 'Dr. Suresh Iyer', type: 'xray', bodyPart: 'Spine', scheduledDate: '2025-06-16', status: 'reviewed', finding: 'Mild degenerative changes at L4-L5' },
];

// ─── Billing ────────────────────────────────────────────────────────────────
export const bills: Bill[] = [
  { id: '1', billNumber: 'INV-2025-001', patientId: '1', patientName: 'Rahul Verma', items: [
    { description: 'Cardiology Consultation', category: 'consultation', quantity: 1, unitPrice: 1500, total: 1500 },
    { description: 'ECG Test', category: 'procedure', quantity: 1, unitPrice: 500, total: 500 },
    { description: 'CBC Test', category: 'lab', quantity: 1, unitPrice: 500, total: 500 },
  ], subtotal: 2500, tax: 450, discount: 0, total: 2950, paidAmount: 2950, dueAmount: 0, status: 'paid', createdAt: '2025-06-10', dueDate: '2025-06-25', paymentMethod: 'UPI' },
  { id: '2', billNumber: 'INV-2025-002', patientId: '2', patientName: 'Aisha Khan', items: [
    { description: 'General Medicine Consultation', category: 'consultation', quantity: 1, unitPrice: 600, total: 600 },
    { description: 'HbA1c Test', category: 'lab', quantity: 1, unitPrice: 700, total: 700 },
    { description: 'Metformin 500mg (30 tablets)', category: 'pharmacy', quantity: 30, unitPrice: 8, total: 240 },
  ], subtotal: 1540, tax: 277, discount: 100, total: 1717, paidAmount: 1000, dueAmount: 717, status: 'partial', createdAt: '2025-06-12', dueDate: '2025-06-27' },
  { id: '3', billNumber: 'INV-2025-003', patientId: '9', patientName: 'Anand Krishnan', items: [
    { description: 'Cardiology Consultation', category: 'consultation', quantity: 1, unitPrice: 1500, total: 1500 },
    { description: 'CT Brain', category: 'procedure', quantity: 1, unitPrice: 4000, total: 4000 },
    { description: 'CBC + Lipid Profile + LFT', category: 'lab', quantity: 3, unitPrice: 800, total: 2400 },
    { description: 'ICU Stay (2 days)', category: 'admission', quantity: 2, unitPrice: 8000, total: 16000 },
  ], subtotal: 23900, tax: 4302, discount: 500, total: 27702, paidAmount: 20000, dueAmount: 7702, status: 'partial', createdAt: '2025-06-14', dueDate: '2025-06-29', paymentMethod: 'Card' },
  { id: '4', billNumber: 'INV-2025-004', patientId: '6', patientName: 'Fatima Begum', items: [
    { description: 'Gynecology Consultation', category: 'consultation', quantity: 1, unitPrice: 1300, total: 1300 },
    { description: 'Ultrasound Abdomen', category: 'procedure', quantity: 1, unitPrice: 1500, total: 1500 },
  ], subtotal: 2800, tax: 504, discount: 0, total: 3304, paidAmount: 0, dueAmount: 3304, status: 'overdue', createdAt: '2025-06-05', dueDate: '2025-06-20' },
  { id: '5', billNumber: 'INV-2025-005', patientId: '5', patientName: 'Ravi Shankar', items: [
    { description: 'Pediatrics Consultation', category: 'consultation', quantity: 1, unitPrice: 800, total: 800 },
  ], subtotal: 800, tax: 144, discount: 0, total: 944, paidAmount: 944, dueAmount: 0, status: 'paid', createdAt: '2025-06-14', dueDate: '2025-06-29', paymentMethod: 'Cash' },
];

// ─── Insurance ──────────────────────────────────────────────────────────────
export const insurances: Insurance[] = [
  { id: '1', providerName: 'Star Health', policyNumber: 'SH-45231', patientId: '1', patientName: 'Rahul Verma', coverageAmount: 500000, usedAmount: 125000, validFrom: '2025-01-01', validUntil: '2025-12-31', status: 'active', claimsCount: 2 },
  { id: '2', providerName: 'ICICI Lombard', policyNumber: 'IL-78432', patientId: '3', patientName: 'Suresh Menon', coverageAmount: 1000000, usedAmount: 450000, validFrom: '2025-01-01', validUntil: '2025-12-31', status: 'active', claimsCount: 4 },
  { id: '3', providerName: 'Bajaj Allianz', policyNumber: 'BA-91234', patientId: '8', patientName: 'Meena Devi', coverageAmount: 300000, usedAmount: 50000, validFrom: '2025-03-01', validUntil: '2026-02-28', status: 'active', claimsCount: 1 },
  { id: '4', providerName: 'HDFC Ergo', policyNumber: 'HE-34567', patientId: '9', patientName: 'Anand Krishnan', coverageAmount: 750000, usedAmount: 600000, validFrom: '2025-01-01', validUntil: '2025-12-31', status: 'active', claimsCount: 5 },
];

export const claims: Claim[] = [
  { id: 'C-001', insuranceId: '1', patientId: '1', patientName: 'Rahul Verma', billId: '1', amount: 2000, submittedDate: '2025-06-11', status: 'approved', remarks: 'Cardiology consultation + tests' },
  { id: 'C-002', insuranceId: '2', patientId: '3', patientName: 'Suresh Menon', billId: '3', amount: 20000, submittedDate: '2025-06-15', status: 'under_review', remarks: 'CT scan + ICU charges' },
  { id: 'C-003', insuranceId: '4', patientId: '9', patientName: 'Anand Krishnan', billId: '3', amount: 15000, submittedDate: '2025-06-14', status: 'paid', remarks: 'ICU admission charges' },
];

// ─── Surgeries / OT ─────────────────────────────────────────────────────────
export const surgeries: Surgery[] = [
  { id: 'S-001', patientId: '3', patientName: 'Suresh Menon', doctorName: 'Dr. Amit Patel', procedureName: 'Knee Arthroscopy', otNumber: 'OT-1', scheduledDate: '2025-06-18', scheduledTime: '09:00', duration: '2 hours', status: 'scheduled' },
  { id: 'S-002', patientId: '1', patientName: 'Rahul Verma', doctorName: 'Dr. Priya Sharma', procedureName: 'Angioplasty', otNumber: 'OT-2', scheduledDate: '2025-06-19', scheduledTime: '10:00', duration: '3 hours', status: 'scheduled' },
  { id: 'S-003', patientId: '9', patientName: 'Anand Krishnan', doctorName: 'Dr. Sneha Reddy', procedureName: 'Carotid Endarterectomy', otNumber: 'OT-1', scheduledDate: '2025-06-17', scheduledTime: '14:00', duration: '4 hours', status: 'in_progress' },
  { id: 'S-004', patientId: '6', patientName: 'Fatima Begum', doctorName: 'Dr. Anjali Desai', procedureName: 'Laparoscopic Cholecystectomy', otNumber: 'OT-3', scheduledDate: '2025-06-16', scheduledTime: '09:00', duration: '1.5 hours', status: 'completed', postOpNotes: 'Surgery successful, patient recovering well' },
];

// ─── Ambulance ──────────────────────────────────────────────────────────────
export const ambulances: Ambulance[] = [
  { id: '1', vehicleNumber: 'MH-01-AB-1234', type: 'advanced', driverName: 'Raj Kumar', driverPhone: '+91 98010 11111', status: 'available', currentLocation: 'Hospital Base' },
  { id: '2', vehicleNumber: 'MH-01-CD-5678', type: 'basic', driverName: 'Sunil Yadav', driverPhone: '+91 98010 22222', status: 'dispatched', currentLocation: 'MG Road, Mumbai', lastTripDate: '2025-06-17' },
  { id: '3', vehicleNumber: 'MH-01-EF-9012', type: 'advanced', driverName: 'Mohammed Ali', driverPhone: '+91 98010 33333', status: 'available', currentLocation: 'Hospital Base' },
  { id: '4', vehicleNumber: 'MH-01-GH-3456', type: 'basic', driverName: 'Vijay Patil', driverPhone: '+91 98010 44444', status: 'maintenance', lastTripDate: '2025-06-16' },
];

// ─── Employees / HR ─────────────────────────────────────────────────────────
export const employees: Employee[] = [
  { id: '1', employeeId: 'EMP-001', name: 'Rajesh Kumar', role: 'Hospital Admin', department: 'Administration', phone: '+91 98001 43210', email: 'rajesh@citygeneral.in', joiningDate: '2022-01-15', salary: 85000, status: 'active', attendance: 95 },
  { id: '2', employeeId: 'EMP-002', name: 'Sunita Sharma', role: 'Receptionist', department: 'Front Desk', phone: '+91 98001 43211', email: 'sunita@citygeneral.in', joiningDate: '2023-03-20', salary: 25000, status: 'active', attendance: 92 },
  { id: '3', employeeId: 'EMP-003', name: 'Geeta Patel', role: 'Nurse', department: 'ICU', phone: '+91 98001 43212', email: 'geeta@citygeneral.in', joiningDate: '2022-06-10', salary: 35000, status: 'active', attendance: 88 },
  { id: '4', employeeId: 'EMP-004', name: 'Manoj Deshmukh', role: 'Pharmacist', department: 'Pharmacy', phone: '+91 98001 43213', email: 'manoj@citygeneral.in', joiningDate: '2023-01-05', salary: 30000, status: 'active', attendance: 94 },
  { id: '5', employeeId: 'EMP-005', name: 'Kavita Joshi', role: 'Lab Technician', department: 'Laboratory', phone: '+91 98001 43214', email: 'kavita@citygeneral.in', joiningDate: '2022-09-01', salary: 28000, status: 'on_leave', attendance: 78 },
  { id: '6', employeeId: 'EMP-006', name: 'Arun Mehta', role: 'Accountant', department: 'Finance', phone: '+91 98001 43215', email: 'arun@citygeneral.in', joiningDate: '2021-11-15', salary: 40000, status: 'active', attendance: 97 },
  { id: '7', employeeId: 'EMP-007', name: 'Pooja Reddy', role: 'HR Manager', department: 'HR', phone: '+91 98001 43216', email: 'pooja@citygeneral.in', joiningDate: '2022-04-20', salary: 50000, status: 'active', attendance: 96 },
  { id: '8', employeeId: 'EMP-008', name: 'Suresh Nair', role: 'Nurse', department: 'General Ward', phone: '+91 98001 43217', email: 'suresh@citygeneral.in', joiningDate: '2023-07-01', salary: 32000, status: 'active', attendance: 91 },
];

// ─── Inventory ──────────────────────────────────────────────────────────────
export const inventoryItems: InventoryItem[] = [
  { id: '1', name: 'Surgical Gloves (Box)', category: 'Consumables', quantity: 500, unit: 'box', unitPrice: 120, supplier: 'MedEquip India', reorderLevel: 100, lastOrdered: '2025-06-01', status: 'in_stock' },
  { id: '2', name: 'Face Masks (N95)', category: 'PPE', quantity: 80, unit: 'box', unitPrice: 250, supplier: 'SafeGuard Supplies', reorderLevel: 50, lastOrdered: '2025-05-20', status: 'in_stock' },
  { id: '3', name: 'IV Cannula 22G', category: 'Medical Supplies', quantity: 30, unit: 'pack', unitPrice: 350, supplier: 'MedEquip India', reorderLevel: 50, lastOrdered: '2025-06-10', status: 'low_stock' },
  { id: '4', name: 'Suture Kit', category: 'Surgical', quantity: 15, unit: 'kit', unitPrice: 800, supplier: 'SurgiTech', reorderLevel: 20, lastOrdered: '2025-05-15', status: 'low_stock' },
  { id: '5', name: 'BP Monitor', category: 'Equipment', quantity: 12, unit: 'piece', unitPrice: 3500, supplier: 'HealthTech', reorderLevel: 5, lastOrdered: '2025-04-01', status: 'in_stock' },
  { id: '6', name: 'Pulse Oximeter', category: 'Equipment', quantity: 8, unit: 'piece', unitPrice: 2800, supplier: 'HealthTech', reorderLevel: 5, lastOrdered: '2025-04-01', status: 'in_stock' },
  { id: '7', name: 'Disposable Syringes 5ml', category: 'Consumables', quantity: 0, unit: 'box', unitPrice: 180, supplier: 'MedEquip India', reorderLevel: 100, lastOrdered: '2025-05-01', status: 'out_of_stock' },
];

// ─── Notifications ──────────────────────────────────────────────────────────
export const notifications: Notification[] = [
  { id: '1', title: 'Appointment Reminder', message: 'Rahul Verma has an appointment with Dr. Priya Sharma at 9:00 AM', type: 'info', timestamp: '2025-06-17T08:30:00', read: false, module: 'Appointments' },
  { id: '2', title: 'Low Stock Alert', message: 'Metformin 500mg is below reorder level (30 remaining)', type: 'warning', timestamp: '2025-06-17T07:00:00', read: false, module: 'Pharmacy' },
  { id: '3', title: 'Lab Report Ready', message: 'CBC report for Rahul Verma is ready for review', type: 'success', timestamp: '2025-06-17T06:45:00', read: true, module: 'Laboratory' },
  { id: '4', title: 'Payment Overdue', message: 'Invoice INV-2025-004 for Fatima Begum is overdue (₹3,304)', type: 'error', timestamp: '2025-06-17T06:00:00', read: false, module: 'Billing' },
  { id: '5', title: 'Surgery Scheduled', message: 'Carotid Endarterectomy for Anand Krishnan scheduled today at 2:00 PM in OT-1', type: 'info', timestamp: '2025-06-17T05:30:00', read: true, module: 'Operation Theatre' },
  { id: '6', title: 'Bed Occupancy Alert', message: 'ICU occupancy is at 83%. Only 2 beds available.', type: 'warning', timestamp: '2025-06-16T22:00:00', read: true, module: 'Bed Management' },
  { id: '7', title: 'Medicine Expiry Warning', message: 'Pantoprazole 40mg (Batch B240710) has expired', type: 'error', timestamp: '2025-06-16T18:00:00', read: false, module: 'Pharmacy' },
  { id: '8', title: 'Insurance Claim Approved', message: 'Claim C-001 for Rahul Verma (₹2,000) has been approved', type: 'success', timestamp: '2025-06-16T15:00:00', read: true, module: 'Insurance' },
];

// ─── Audit Logs ─────────────────────────────────────────────────────────────
export const auditLogs: AuditLog[] = [
  { id: '1', userId: 'u1', userName: 'Dr. Rajesh Kumar', action: 'Login', module: 'Auth', details: 'Successful login from Chrome/Mac', ipAddress: '192.168.1.100', timestamp: '2025-06-17T08:00:00' },
  { id: '2', userId: 'u1', userName: 'Dr. Rajesh Kumar', action: 'View', module: 'Dashboard', details: 'Viewed hospital dashboard', ipAddress: '192.168.1.100', timestamp: '2025-06-17T08:01:00' },
  { id: '3', userId: 'u2', userName: 'Sunita Sharma', action: 'Create', module: 'Appointments', details: 'Booked appointment for Rahul Verma with Dr. Priya Sharma', ipAddress: '192.168.1.105', timestamp: '2025-06-17T08:15:00' },
  { id: '4', userId: 'u3', userName: 'Geeta Patel', action: 'Update', module: 'IPD', details: 'Updated bed status for ICU-B012', ipAddress: '192.168.1.110', timestamp: '2025-06-17T08:30:00' },
  { id: '5', userId: 'u4', userName: 'Manoj Deshmukh', action: 'Create', module: 'Pharmacy', details: 'Added new medicine batch B240901 - Azithromycin 250mg', ipAddress: '192.168.1.115', timestamp: '2025-06-17T09:00:00' },
  { id: '6', userId: 'u5', userName: 'Kavita Joshi', action: 'Update', module: 'Laboratory', details: 'Uploaded lab results for LO-001 (Rahul Verma)', ipAddress: '192.168.1.120', timestamp: '2025-06-17T09:30:00' },
  { id: '7', userId: 'u6', userName: 'Arun Mehta', action: 'Create', module: 'Billing', details: 'Generated invoice INV-2025-005 for Ravi Shankar (₹944)', ipAddress: '192.168.1.125', timestamp: '2025-06-17T10:00:00' },
  { id: '8', userId: 'u1', userName: 'Dr. Rajesh Kumar', action: 'Update', module: 'Settings', details: 'Updated hospital notification preferences', ipAddress: '192.168.1.100', timestamp: '2025-06-17T10:30:00' },
];

// ─── Documents ──────────────────────────────────────────────────────────────
export const documents: Document[] = [
  { id: '1', name: 'Rahul_Verma_ECG_Report.pdf', type: 'report', patientId: '1', patientName: 'Rahul Verma', uploadedBy: 'Dr. Priya Sharma', uploadedAt: '2025-06-10', fileSize: '2.4 MB', fileType: 'PDF' },
  { id: '2', name: 'Aisha_Khan_Prescription.pdf', type: 'prescription', patientId: '2', patientName: 'Aisha Khan', uploadedBy: 'Dr. Kavita Nair', uploadedAt: '2025-06-12', fileSize: '1.1 MB', fileType: 'PDF' },
  { id: '3', name: 'Suresh_Menon_Insurance.pdf', type: 'insurance', patientId: '3', patientName: 'Suresh Menon', uploadedBy: 'Sunita Sharma', uploadedAt: '2025-06-14', fileSize: '3.2 MB', fileType: 'PDF' },
  { id: '4', name: 'Fatima_Begum_Consent.pdf', type: 'consent', patientId: '6', patientName: 'Fatima Begum', uploadedBy: 'Dr. Anjali Desai', uploadedAt: '2025-06-16', fileSize: '0.8 MB', fileType: 'PDF' },
  { id: '5', name: 'Anand_Krishnan_CT_Brain.pdf', type: 'report', patientId: '9', patientName: 'Anand Krishnan', uploadedBy: 'Dr. Vikram Joshi', uploadedAt: '2025-06-17', fileSize: '5.1 MB', fileType: 'PDF' },
];
