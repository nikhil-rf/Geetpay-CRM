import './App.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar.jsx'
import Topbar from './components/layout/Topbar.jsx'
import LeadManagementPage from './pages/LeadManagementPage.jsx'
import ViewLeadPage from './pages/ViewLeadPage.jsx'

function App() {
  return (
    <ThemeProvider>
      <div className="flex h-screen flex-col overflow-hidden bg-zinc-50 dark:bg-zinc-900 transition-colors duration-150">
        {/* Top navigation bar */}
        <Topbar />

        {/* Body: sidebar + main content */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <Sidebar />
          <main
            className="flex-1 overflow-y-auto"
            id="main-content"
            aria-label="Main content"
          >
            <Routes>
              <Route path="/" element={<LeadManagementPage />} />
              <Route path="/leads/:leadId" element={<ViewLeadPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
