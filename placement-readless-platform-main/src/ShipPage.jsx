import React, { useState, useEffect } from 'react';
import { ShieldAlert, Rocket, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const STORAGE_KEY = 'prp_test_checklist';
const TOTAL_TESTS = 10;

export default function ShipPage() {
    const navigate = useNavigate();
    const [checkedCount, setCheckedCount] = useState(0);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const state = JSON.parse(saved);
                const count = Object.values(state).filter(Boolean).length;
                setCheckedCount(count);
            }
        } catch (e) {
            console.error('Failed to read checklist state', e);
        }
        setIsChecking(false);
    }, []);

    if (isChecking) return null;

    const isLocked = checkedCount < TOTAL_TESTS;

    if (isLocked) {
        return (
            <div className="min-h-screen bg-gray-50 py-20 px-4 flex flex-col items-center justify-center font-sans">
                <div className="bg-white max-w-md w-full rounded-2xl border border-orange-200 shadow-xl overflow-hidden text-center">
                    <div className="bg-orange-50 p-8 border-b border-orange-100 flex flex-col items-center">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <ShieldAlert size={32} className="text-orange-500" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Deployment Locked</h1>
                        <p className="text-orange-800 text-sm font-medium">Quality Assurance Incomplete</p>
                    </div>
                    <div className="p-8">
                        <p className="text-gray-600 mb-6">
                            You have <strong className="text-gray-900">{TOTAL_TESTS - checkedCount}</strong> failing or unresolved tests in the master checklist. All tests must pass before shipping.
                        </p>

                        <div className="bg-gray-50 rounded-lg p-4 mb-8 flex justify-between items-center border border-gray-100">
                            <span className="text-sm font-semibold text-gray-500">Current Status</span>
                            <span className="text-lg font-bold text-orange-600">{checkedCount} / {TOTAL_TESTS} Passed</span>
                        </div>

                        <button
                            onClick={() => navigate('/prp/07-test')}
                            className="w-full bg-gray-900 text-white rounded-xl py-3.5 font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2 shadow-sm"
                        >
                            Return to Checklist
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-20 px-4 flex flex-col items-center justify-center font-sans">
            <Link to="/prp/07-test" className="absolute top-8 left-8 flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-gray-900 transition">
                <ArrowLeft size={16} /> Back to Checklist
            </Link>

            <div className="bg-white max-w-lg w-full rounded-2xl border border-gray-200 shadow-xl overflow-hidden text-center">
                <div className="bg-green-50 p-10 border-b border-green-100 flex flex-col items-center">
                    <div className="relative mb-6">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg relative z-10">
                            <Rocket size={40} className="text-green-500" />
                        </div>
                        <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Ready to Ship!</h1>
                    <p className="text-green-800 text-sm font-medium flex items-center justify-center gap-1.5">
                        <CheckCircle2 size={16} /> All QA Checks Passed
                    </p>
                </div>
                <div className="p-10 space-y-6">
                    <p className="text-gray-600 text-lg">
                        The Placement Readiness Platform is fully verified across all core modules. Data structures are hardened, and the UI is stable.
                    </p>

                    <button
                        onClick={() => alert("Deployment initiated... (Simulation)")}
                        className="w-full bg-indigo-600 text-white rounded-xl py-4 font-bold text-lg hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                        Deploy to Production
                    </button>
                </div>
            </div>
        </div>
    );
}
