import React, { useState, useEffect } from 'react';
import { CheckCircle2, Copy, Rocket, Link as LinkIcon, ExternalLink, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'prp_final_submission';
const CHECKLIST_KEY = 'prp_test_checklist';

const STEPS = [
    "Project Initialization & Architecture Setup",
    "Tailwind CSS & Component Library Integration",
    "React Router & Navigation Implementation",
    "Dashboard Layouts & Placeholder Screens",
    "JD Parsing & Formatting Logic",
    "Company Intel & Round Mapping Engine",
    "Interactive Skills & Scoring Rules",
    "Data Persistence & History Robustness"
];

// Simple URL validation
const isValidUrl = (string) => {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
};

export default function ProofPage() {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });

    const [checklistComplete, setChecklistComplete] = useState(false);

    // Load initial state
    useEffect(() => {
        try {
            const savedLinks = localStorage.getItem(STORAGE_KEY);
            if (savedLinks) {
                setLinks(JSON.parse(savedLinks));
            }

            const savedChecklist = localStorage.getItem(CHECKLIST_KEY);
            if (savedChecklist) {
                const state = JSON.parse(savedChecklist);
                const count = Object.values(state).filter(Boolean).length;
                setChecklistComplete(count === 10);
            }
        } catch (e) {
            console.error('Failed to load storage', e);
        }
    }, []);

    // Save link state
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
    }, [links]);

    const handleLinkChange = (field, value) => {
        setLinks(prev => ({ ...prev, [field]: value }));
    };

    const hasValidLinks = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);
    const isShipped = checklistComplete && hasValidLinks;

    const handleCopy = () => {
        if (!hasValidLinks) {
            alert("Please provide valid URLs for all artifacts before copying.");
            return;
        }

        const textToCopy = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;

        navigator.clipboard.writeText(textToCopy).then(() => {
            alert("Submission text copied to clipboard!");
        }).catch(err => {
            console.error('Failed to copy text: ', err);
            alert("Failed to copy. Please try again.");
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 flex justify-center font-sans text-gray-900">
            <div className="max-w-4xl w-full space-y-8">

                {/* Header & Status */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Final Submission</h1>
                        <p className="text-gray-500">Placement Readiness Platform Proof of Work</p>
                    </div>

                    <div className={`px-6 py-3 rounded-xl border flex flex-col items-center justify-center min-w-[160px] ${isShipped
                            ? 'bg-green-50 border-green-200 text-green-700'
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}>
                        <span className="text-xs font-bold uppercase tracking-wider opacity-80 mb-1">Project Status</span>
                        {isShipped ? (
                            <div className="flex items-center gap-2 text-xl font-bold">
                                <Rocket size={20} /> Shipped
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 text-xl font-bold">
                                <ShieldAlert size={20} /> In Progress
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left Column: Completion Overview */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                                <h2 className="text-lg font-bold flex items-center gap-2">
                                    <CheckCircle2 size={20} className="text-green-500" />
                                    Step Completion Overview
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">Foundational modules configured for shipment.</p>
                            </div>
                            <div className="p-6 divide-y divide-gray-100 flex-1">
                                {STEPS.map((step, idx) => (
                                    <div key={idx} className="py-3 flex items-start gap-3 first:pt-0 last:pb-0">
                                        <div className="mt-0.5">
                                            <CheckCircle2 size={18} className="text-green-500" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-gray-800">{step}</p>
                                            <p className="text-xs font-bold text-green-600 uppercase tracking-widest mt-0.5">Completed</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Artifacts & Export */}
                    <div className="space-y-6">

                        {/* Artifact Inputs */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                                <h2 className="text-lg font-bold flex items-center gap-2">
                                    <LinkIcon size={20} className="text-indigo-500" />
                                    Artifact Inputs
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">Required repository and deployment links.</p>
                            </div>
                            <div className="p-6 space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex justify-between">
                                        Lovable Project Link
                                        {links.lovable && !isValidUrl(links.lovable) && <span className="text-red-500 text-xs font-normal">Invalid URL format</span>}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <ExternalLink size={16} />
                                        </div>
                                        <input
                                            type="url"
                                            placeholder="https://lovable.dev/projects/..."
                                            value={links.lovable}
                                            onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex justify-between">
                                        GitHub Repository Link
                                        {links.github && !isValidUrl(links.github) && <span className="text-red-500 text-xs font-normal">Invalid URL format</span>}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <ExternalLink size={16} />
                                        </div>
                                        <input
                                            type="url"
                                            placeholder="https://github.com/username/repo"
                                            value={links.github}
                                            onChange={(e) => handleLinkChange('github', e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex justify-between">
                                        Deployed URL
                                        {links.deployed && !isValidUrl(links.deployed) && <span className="text-red-500 text-xs font-normal">Invalid URL format</span>}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <ExternalLink size={16} />
                                        </div>
                                        <input
                                            type="url"
                                            placeholder="https://your-app.vercel.app"
                                            value={links.deployed}
                                            onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Export/Submission Action */}
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">

                            {!checklistComplete ? (
                                <div className="mb-4 text-orange-600 bg-orange-50 px-4 py-2 rounded-lg text-sm w-full flex items-center justify-center gap-2">
                                    <ShieldAlert size={16} /> QA Checklist Incomplete
                                    <Link to="/prp/07-test" className="underline font-bold ml-1 text-orange-700 hover:text-orange-900">Run Tests</Link>
                                </div>
                            ) : null}

                            {!hasValidLinks ? (
                                <p className="text-sm text-gray-500 mb-4">Provide all 3 valid artifact links to unlock export.</p>
                            ) : null}

                            <button
                                onClick={handleCopy}
                                disabled={!hasValidLinks || !checklistComplete}
                                className={`w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${(hasValidLinks && checklistComplete)
                                        ? 'bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                                        : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                                    }`}
                            >
                                <Copy size={18} /> Copy Final Submission
                            </button>
                        </div>

                    </div>
                </div>

                {/* Conditional Success Message */}
                {isShipped && (
                    <div className="bg-indigo-900 border border-indigo-800 rounded-xl p-8 md:p-12 text-center text-indigo-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-500/20 mb-6 ring-8 ring-indigo-500/10">
                            <Rocket size={32} className="text-indigo-300" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">Mission Accomplished</h2>
                        <div className="max-w-xl mx-auto space-y-2 text-indigo-200/90 text-lg md:text-xl font-medium leading-relaxed">
                            <p>You built a real product.</p>
                            <p>Not a tutorial. Not a clone.</p>
                            <p>A structured tool that solves a real problem.</p>
                            <div className="pt-4 mt-4 border-t border-indigo-800/50">
                                <p className="text-white font-bold tracking-wide">This is your proof of work.</p>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
