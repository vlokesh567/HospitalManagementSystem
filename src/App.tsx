import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/auth/Login';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import Hospitals from '@/pages/hospitals/Hospitals';
import Patients from '@/pages/patients/Patients';
import Appointments from '@/pages/appointments/Appointments';
import OPD from '@/pages/opd/OPD';
import IPD from '@/pages/ipd/IPD';
import Doctors from '@/pages/doctors/Doctors';
import Nurses from '@/pages/nurses/Nurses';
import Departments from '@/pages/departments/Departments';
import Beds from '@/pages/beds/Beds';
import Pharmacy from '@/pages/pharmacy/Pharmacy';
import Laboratory from '@/pages/laboratory/Laboratory';
import Radiology from '@/pages/radiology/Radiology';
import Billing from '@/pages/billing/Billing';
import Insurance from '@/pages/insurance/Insurance';
import OperationTheatre from '@/pages/ot/OperationTheatre';
import Ambulance from '@/pages/ambulance/Ambulance';
import HR from '@/pages/hr/HR';
import Inventory from '@/pages/inventory/Inventory';
import Reports from '@/pages/reports/Reports';
import Notifications from '@/pages/notifications/Notifications';
import Documents from '@/pages/documents/Documents';
import AuditLogs from '@/pages/audit/AuditLogs';
import PatientPortal from '@/pages/patient-portal/PatientPortal';
import Settings from '@/pages/settings/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="hospitals" element={<Hospitals />} />
          <Route path="patients" element={<Patients />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="opd" element={<OPD />} />
          <Route path="ipd" element={<IPD />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="nurses" element={<Nurses />} />
          <Route path="departments" element={<Departments />} />
          <Route path="beds" element={<Beds />} />
          <Route path="pharmacy" element={<Pharmacy />} />
          <Route path="laboratory" element={<Laboratory />} />
          <Route path="radiology" element={<Radiology />} />
          <Route path="billing" element={<Billing />} />
          <Route path="insurance" element={<Insurance />} />
          <Route path="ot" element={<OperationTheatre />} />
          <Route path="ambulance" element={<Ambulance />} />
          <Route path="hr" element={<HR />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="documents" element={<Documents />} />
          <Route path="audit-logs" element={<AuditLogs />} />
          <Route path="patient-portal" element={<PatientPortal />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
