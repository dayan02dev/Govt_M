import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import MyDay from "./pages/MyDay";
import PatientSummary from "./pages/PatientSummary";
import EncounterWorkspace from "./pages/EncounterWorkspace";
import Results from "./pages/Results";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Patient Interface Components
import { PatientAppShell } from "./components/patient/PatientAppShell";
import { PatientOnboarding } from "./pages/patient/PatientOnboarding";
import { PatientLogin } from "./pages/patient/PatientLogin";
import { PatientHome } from "./pages/patient/PatientHome";
import { PatientRecords } from "./pages/patient/PatientRecords";
import { PatientMedications } from "./pages/patient/PatientMedications";
import VoiceAssistant from "./pages/patient/VoiceAssistant";
import BookAppointment from "./pages/patient/BookAppointment";
import CheckInQR from "./pages/patient/CheckInQR";
import ShareRecords from "./pages/patient/ShareRecords";

const queryClient = new QueryClient();

const isPatientOnly = (
  (import.meta as any).env?.VITE_PATIENT_ONLY === '1' ||
  (import.meta as any).env?.VITE_PATIENT_ONLY === 'true'
);
const isDoctorOnly = (
  (import.meta as any).env?.VITE_DOCTOR_ONLY === '1' ||
  (import.meta as any).env?.VITE_DOCTOR_ONLY === 'true'
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Root redirect based on mode */}
          <Route
            path="/"
            element={<Navigate to={isPatientOnly ? "/patient/home" : "/my-day"} replace />}
          />

          {/* Doctor Interface Routes (hidden if patient-only) */}
          {!isPatientOnly && (
            <>
              <Route path="/login" element={<Login />} />
              <Route path="/my-day" element={<MyDay />} />
              <Route path="/patient/:id/summary" element={<PatientSummary />} />
              <Route path="/patient/:id/encounter" element={<EncounterWorkspace />} />
              <Route path="/results" element={<Results />} />
              <Route path="/settings" element={<Settings />} />
            </>
          )}

          {/* Patient Interface Routes (hidden if doctor-only) */}
          {!isDoctorOnly && (
            <>
              <Route path="/patient/onboarding" element={<PatientOnboarding />} />
              <Route path="/patient/login" element={<PatientLogin />} />
              <Route path="/patient/*" element={<PatientAppShell />}>
                {/* Default index under /patient goes to home */}
                <Route index element={<Navigate to="home" replace />} />
                <Route path="home" element={<PatientHome />} />
                <Route path="records" element={<PatientRecords />} />
                <Route path="meds" element={<PatientMedications />} />
                <Route path="appointments" element={<div className="p-4">Appointments Page - Coming Soon</div>} />
                <Route path="more" element={<div className="p-4">More Page - Coming Soon</div>} />
                <Route path="voice" element={<VoiceAssistant />} />
                <Route path="share" element={<ShareRecords />} />
                <Route path="consent" element={<div className="p-4">Consent Management - Coming Soon</div>} />
                <Route path="education" element={<div className="p-4">Health Education - Coming Soon</div>} />
                <Route path="track" element={<div className="p-4">Health Tracking - Coming Soon</div>} />
                <Route path="inbox" element={<div className="p-4">Notifications - Coming Soon</div>} />
                <Route path="help" element={<div className="p-4">Help & Support - Coming Soon</div>} />
                <Route path="sync" element={<div className="p-4">Sync Status - Coming Soon</div>} />
                <Route path="emergency" element={<div className="p-4">Emergency Info - Coming Soon</div>} />
                <Route path="appointments/book" element={<BookAppointment />} />
                <Route path="checkin" element={<CheckInQR />} />
                <Route path="records/:id" element={<div className="p-4">Record Detail - Coming Soon</div>} />
                <Route path="meds/schedule" element={<div className="p-4">Medicine Schedule - Coming Soon</div>} />
              </Route>
            </>
          )}

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
