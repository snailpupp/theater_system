import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

import SignInPage from './pages/SignInPage/SignInPage';
import SignUpPage from './pages/SignUpPage/SignUpPage';
import MainPage from './pages/MainPage/MainPage';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import RecordsPage from './pages/RecordsPage/RecordsPage';
import OrdersPage from './pages/OrdersPage/OrdersPage';
import HistoryPage from './pages/HistoryPage/HistoryPage';

import AccountPage from './pages/AccountPage/AccountPage';
import ChangePasswordPage from './pages/ChangePasswordPage/ChangePasswordPage';

import AdministrationPage from './pages/AdministrationPage/AdministrationPage';
import ProductionPage from './pages/ProductionPage/ProductionPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/sign-in' element={<SignInPage />} />
        <Route path='/sign-up' element={<SignUpPage />} />

        <Route path='/' element={<MainPage />} />
        <Route path='/catalog' element={<CatalogPage />} />

        <Route path='/account' element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
        <Route path='/change-password' element={<ProtectedRoute><ChangePasswordPage /></ProtectedRoute>} />

        <Route path='/administration/' element={<ProtectedRoute><AdministrationPage /></ProtectedRoute>} />
        <Route path='/administration/:view' element={<ProtectedRoute><AdministrationPage /></ProtectedRoute>} />

        <Route path='/records' element={<ProtectedRoute><RecordsPage /></ProtectedRoute>} />
        <Route path='/orders' element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
        <Route path='/history' element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />

        <Route path='/production/:id' element={<ProtectedRoute><ProductionPage /></ProtectedRoute>} />

        {/* <Route path='/my-orders' element={<ProtectedRoute><ClientOffersPage /></ProtectedRoute>} />
        <Route path='/my-orders/:id' element={<ProtectedRoute><ClientOffersPage /></ProtectedRoute>} />
        <Route path='/my-orders/:id/:view' element={<ProtectedRoute><ClientOffersPage /></ProtectedRoute>} />

        <Route path='/orders' element={<ProtectedRoute><EmployeeRecordsPage /></ProtectedRoute>} />
        <Route path='/orders/:id' element={<ProtectedRoute><EmployeeRecordsPage /></ProtectedRoute>} />
        <Route path='/orders/:id/:view' element={<ProtectedRoute><EmployeeRecordsPage /></ProtectedRoute>} /> */}
      </Routes>
    </Router>
  );
}

export default App;
