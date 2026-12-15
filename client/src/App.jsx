import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import BarcodeScanner from './pages/BarcodeScanner';
import PhoneVerification from './pages/PhoneVerification';
import RewardScreen from './pages/RewardScreen';
import KioskShell from './components/KioskShell';
import { SessionProvider } from './kiosk/SessionContext';
import './index.css';

function App() {
  return (
    <Router>
      <SessionProvider>
        <KioskShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scan" element={<BarcodeScanner />} />
            <Route path="/verify" element={<PhoneVerification />} />
            <Route path="/reward" element={<RewardScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </KioskShell>
      </SessionProvider>
    </Router>
  );
}

export default App;
