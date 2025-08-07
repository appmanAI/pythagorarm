import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { DashboardLayout } from "./components/DashboardLayout"
import { Dashboard } from "./pages/Dashboard"
import { Properties } from "./pages/Properties"
import { Applications } from "./pages/Applications"
import { Leases } from "./pages/Leases"
import { Tenants } from "./pages/Tenants"
import { Owners } from "./pages/Owners"
import { Maintenance } from "./pages/Maintenance"
import { Accounting } from "./pages/Accounting"
import { Reports } from "./pages/Reports"
import { Settings } from "./pages/Settings"
import { PropertyDetails } from "./pages/PropertyDetails"
import { TenantPortal } from "./pages/TenantPortal"
import { OwnerPortal } from "./pages/OwnerPortal"
import { BlankPage } from "./pages/BlankPage"

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="ui-theme">
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="properties" element={<Properties />} />
              <Route path="properties/:id" element={<PropertyDetails />} />
              <Route path="applications" element={<Applications />} />
              <Route path="leases" element={<Leases />} />
              <Route path="tenants" element={<Tenants />} />
              <Route path="owners" element={<Owners />} />
              <Route path="maintenance" element={<Maintenance />} />
              <Route path="accounting" element={<Accounting />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="tenant-portal" element={<TenantPortal />} />
              <Route path="owner-portal" element={<OwnerPortal />} />
            </Route>
            <Route path="*" element={<BlankPage />} />
          </Routes>
        </Router>
        <Toaster />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App