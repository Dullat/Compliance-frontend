import { useState } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./App.css";
import Layout from "./layouts/Layout.jsx";
import Organizations from "./pages/Organizations.jsx";
import Reports from "./pages/Reports.jsx";
import Dashboard from "./pages/DashBoard.jsx";
import ComplianceEngine from "./pages/ComplianceEngine.jsx";
import RuleAndPolicies from "./pages/RuleAndPolicies.jsx";
import Product from "./pages/Product.jsx";
import Signup from "./pages/auth/Signup.jsx";
import Signin from "./pages/auth/Signin.jsx";
import LogoutPage from "./pages/auth/LogoutPage.jsx";
import SignupPage from "./pages/auth/Signup.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ThemeContextProvider } from "./context/ThemeContext.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Dashboard />} />
      <Route path="/organization" element={<Organizations />} />
      <Route path="/products" element={<Product />} />
      <Route path="/rules-and-policies" element={<RuleAndPolicies />} />
      <Route path="/compliance-engine" element={<ComplianceEngine />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/logout" element={<LogoutPage />} />
      <Route path="/signup" element={<Signup />} />
    </Route>,
  ),
);

function App() {
  return (
    <AuthProvider>
      <ThemeContextProvider>
        <RouterProvider router={router} />
      </ThemeContextProvider>
    </AuthProvider>
  );
}

export default App;
