import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppAtria from './atria/AppAtria';
import UrbanStyle from './urbanstyle/UrbanStyle';
import SmartPanel from './smartpanel/SmartPanel';
import VIPForm from './vipform/VIPForm';
import ClinicVidaPlena from './clinicavidaplena/ClinicVidaPlena';
import DevInsights from './devinsights/DevInsights';
import PortfolioApp from './AppPortfolio';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/atria" element={<AppAtria />} />
        <Route path="/urbanstyle" element={<UrbanStyle />} />
        <Route path="/smartpanel" element={<SmartPanel />} />
        <Route path="/vipform" element={<VIPForm />} />
        <Route path="/clinicavidaplena" element={<ClinicVidaPlena />} />
        <Route path="/devinsights/*" element={<DevInsights />} />
        <Route path="/*" element={<PortfolioApp />} />
      </Routes>
    </BrowserRouter>
  );
}
