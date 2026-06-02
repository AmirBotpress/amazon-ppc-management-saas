import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import LockedPage from "./components/LockedPage";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/overview" element={<LockedPage />} />
      <Route path="/dashboard/quotes" element={<LockedPage />} />
      <Route path="/dashboard/quotes/new" element={<LockedPage />} />
      <Route path="/dashboard/integrations" element={<LockedPage />} />
      <Route path="/dashboard/products" element={<LockedPage />} />
      <Route path="/dashboard/settings" element={<LockedPage />} />
      <Route path="/dashboard/customers" element={<LockedPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;