import { BrowserRouter, Routes, Route, Link, Outlet, useNavigate } from 'react-router-dom'
import { Code, Video, BarChart, LayoutDashboard, CheckSquare, BookOpen, User, Menu } from 'lucide-react'
import { useState } from 'react'

import DashboardHome from './DashboardHome.jsx'
import Assessments from './Assessments.jsx'
import TestChecklist from './TestChecklist.jsx'
import ShipPage from './ShipPage.jsx'
import ProofPage from './ProofPage.jsx'

// Landing Page
function LandingPage() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <header className="px-6 py-4 flex justify-between items-center max-w-7xl w-full mx-auto">
                <div className="text-xl font-bold text-primary">Placement Prep</div>
                <button onClick={() => navigate('/dashboard')} className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-opacity-90 transition">
                    Go to Dashboard
                </button>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="py-20 px-6 max-w-5xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
                        Ace Your Placement
                    </h1>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Practice, assess, and prepare for your dream job. Everything you need to succeed in your interviews in one place.
                    </p>
                    <button onClick={() => navigate('/dashboard')} className="px-8 py-4 text-lg font-bold text-white bg-primary rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition transform duration-200">
                        Get Started
                    </button>
                </section>

                {/* Features Section */}
                <section className="py-20 px-6 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition bg-gray-50">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                                    <Code size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Practice Problems</h3>
                                <p className="text-gray-600">Access thousands of coding challenges across various difficulty levels.</p>
                            </div>
                            <div className="p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition bg-gray-50">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                                    <Video size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Mock Interviews</h3>
                                <p className="text-gray-600">Schedule peer-to-peer or expert mock interviews to build confidence.</p>
                            </div>
                            <div className="p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition bg-gray-50">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                                    <BarChart size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Track Progress</h3>
                                <p className="text-gray-600">Visualize your learning journey and identify areas for improvement.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-8 text-center text-gray-500 border-t border-gray-200 bg-white">
                <p>&copy; {new Date().getFullYear()} Placement Prep. All rights reserved.</p>
            </footer>
        </div>
    )
}

// App Shell
function AppShell() {
    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Practice', path: '/dashboard/practice', icon: Code },
        { name: 'Assessments', path: '/dashboard/assessments', icon: CheckSquare },
        { name: 'Resources', path: '/dashboard/resources', icon: BookOpen },
        { name: 'Profile', path: '/dashboard/profile', icon: User },
    ]

    return (
        <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
            {/* Sidebar for Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-full">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold">P</div>
                    <span className="text-xl font-bold text-gray-900">Placement Prep</span>
                </div>
                <nav className="flex-1 px-4 py-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <Link key={item.path} to={item.path} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-primary/10 hover:text-primary transition font-medium">
                                <Icon size={20} />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 shrink-0">
                    <div className="flex items-center gap-4">
                        <button className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md">
                            <Menu size={20} />
                        </button>
                        <h1 className="text-xl font-semibold text-gray-800 md:hidden">Placement Prep</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden shadow-sm">
                            <User size={20} />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6 bg-gray-50">
                    <div className="max-w-6xl mx-auto h-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}


/* eslint-disable react/prop-types */
const PlaceholderPage = ({ title }) => (
    <div className="h-full flex flex-col">
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex-1 p-6 flex items-center justify-center">
            <p className="text-gray-400">{title} Content Coming Soon</p>
        </div>
    </div>
)
/* eslint-enable react/prop-types */

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/prp/07-test" element={<TestChecklist />} />
                <Route path="/prp/08-ship" element={<ShipPage />} />
                <Route path="/prp/proof" element={<ProofPage />} />
                <Route path="/dashboard" element={<AppShell />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="practice" element={<PlaceholderPage title="Practice" />} />
                    <Route path="assessments" element={<Assessments />} />
                    <Route path="resources" element={<PlaceholderPage title="Resources" />} />
                    <Route path="profile" element={<PlaceholderPage title="Profile" />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
