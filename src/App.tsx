import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'
import { AuthRoutes } from '@/routes/auth'
import ScrollToTop from './utils/Scroll'

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Navbar />
            <div className="pt-12">
                <Routes>
                    <Route path="/*" element={<AuthRoutes />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App