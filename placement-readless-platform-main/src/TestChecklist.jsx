import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TESTS = [
    { id: 't1', label: 'JD required validation works', hint: 'Submit with empty or space-only JD' },
    { id: 't2', label: 'Short JD warning shows for <200 chars', hint: 'Submit with "Short" as JD text' },
    { id: 't3', label: 'Skills extraction groups correctly', hint: 'Verify UI buckets (coreCS, languages, etc.) render properly' },
    { id: 't4', label: 'Round mapping changes based on company + skills', hint: 'Try "Google" vs "AcmeCorp"' },
    { id: 't5', label: 'Score calculation is deterministic', hint: 'Analyze same JD twice, check if score is identical' },
    { id: 't6', label: 'Skill toggles update score live', hint: 'Click any extracted skill pill on Results view' },
    { id: 't7', label: 'Changes persist after refresh', hint: 'Toggle a skill, refresh page, check if score retained' },
    { id: 't8', label: 'History saves and loads correctly', hint: 'Check the Assessments History tab' },
    { id: 't9', label: 'Export buttons copy the correct content', hint: 'Use "Copy Rounds" and "Copy Questions"' },
    { id: 't10', label: 'No console errors on core pages', hint: 'Open F12 Console and navigate around' }
];

const STORAGE_KEY = 'prp_test_checklist';

export default function TestChecklist() {
    const navigate = useNavigate();
    const [checkedState, setCheckedState] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (e) {
            console.error('Failed to load checklist state', e);
        }
        return TESTS.reduce((acc, test) => ({ ...acc, [test.id]: false }), {});
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedState));
    }, [checkedState]);

    const handleToggle = (id) => {
        setCheckedState(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset all test progress?")) {
            setCheckedState(TESTS.reduce((acc, test) => ({ ...acc, [test.id]: false }), {}));
        }
    };

    const checkedCount = Object.values(checkedState).filter(Boolean).length;
    const totalCount = TESTS.length;
    const isComplete = checkedCount === totalCount;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 flex justify-center font-sans text-gray-900">
            <div className="max-w-3xl w-full space-y-8">

                {/* Header */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-2">Quality Assurance</h1>
                            <p className="text-gray-500">Placement Readiness Platform Test Checklist</p>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                            <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 flex items-center gap-3">
                                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Tests Passed</span>
                                <span className={`text-2xl font-bold ${isComplete ? 'text-green-600' : 'text-indigo-600'}`}>
                                    {checkedCount} <span className="text-gray-400 text-base font-medium">/ {totalCount}</span>
                                </span>
                            </div>
                            <button
                                onClick={handleReset}
                                className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-700 transition"
                            >
                                <RotateCcw size={14} /> Reset checklist
                            </button>
                        </div>
                    </div>

                    {!isComplete && (
                        <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4 flex gap-3 text-orange-800">
                            <AlertTriangle size={20} className="shrink-0 mt-0.5 text-orange-500" />
                            <div>
                                <h4 className="font-semibold text-sm">Action Required</h4>
                                <p className="text-sm mt-1 text-orange-700/80">Fix issues and complete all tests before shipping. Route /prp/08-ship is locked.</p>
                            </div>
                        </div>
                    )}

                    {isComplete && (
                        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3 items-center justify-between text-green-800">
                            <div className="flex gap-3">
                                <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-green-600" />
                                <div>
                                    <h4 className="font-semibold text-sm">All Tests Passed</h4>
                                    <p className="text-sm mt-1 text-green-700/80">The platform is stable and ready for production deployment.</p>
                                </div>
                            </div>
                            <button
                                onClick={() => navigate('/prp/08-ship')}
                                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition flex items-center gap-2"
                            >
                                Proceed to Ship <ArrowRight size={16} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Checklist */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-lg font-bold">Verification Steps</h2>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {TESTS.map((test) => {
                            const isChecked = checkedState[test.id];
                            return (
                                <div
                                    key={test.id}
                                    onClick={() => handleToggle(test.id)}
                                    className={`p-5 flex gap-4 cursor-pointer transition hover:bg-gray-50/80 ${isChecked ? 'bg-gray-50/50' : 'bg-white'}`}
                                >
                                    <div className="shrink-0 mt-0.5">
                                        {isChecked ? (
                                            <CheckCircle2 className="text-green-500" size={22} />
                                        ) : (
                                            <Circle className="text-gray-300" size={22} />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className={`font-semibold text-[15px] ${isChecked ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                            {test.label}
                                        </p>
                                        {test.hint && (
                                            <p className={`text-sm mt-1 ${isChecked ? 'text-gray-400' : 'text-gray-500'}`}>
                                                <span className="font-medium">How to test:</span> {test.hint}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
}
