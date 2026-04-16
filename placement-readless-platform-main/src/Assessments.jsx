import React, { useState, useEffect } from 'react';
import { analyzeJD, saveToHistory, getHistory, updateHistoryEntry } from './utils/analyze';
import { Search, History as HistoryIcon, ArrowLeft, CheckCircle2, Building, Briefcase, FileText, Calendar, Copy, Download, Zap, Info } from 'lucide-react';

export default function Assessments() {
    const [view, setView] = useState('form'); // 'form', 'history', 'results'
    const [activeResult, setActiveResult] = useState(null);

    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [jdText, setJdText] = useState('');

    const [validationWarning, setValidationWarning] = useState('');

    const handleAnalyze = (e) => {
        e.preventDefault();
        setValidationWarning('');
        if (!jdText.trim()) return;
        if (jdText.length < 200) {
            setValidationWarning('This JD is too short to analyze deeply. Paste full JD for better output.');
            return;
        }

        const result = analyzeJD(company, role, jdText);
        saveToHistory(result);
        setActiveResult(result);
        setView('results');
    };

    const openHistory = () => setView('history');

    return (
        <div className="h-full flex flex-col font-sans">
            {/* Header logic */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                    {view === 'form' ? 'New Assessment (JD Analysis)' : view === 'history' ? 'Assessment History' : 'Analysis Results'}
                </h2>
                {view === 'form' && (
                    <button onClick={openHistory} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition shadow-sm">
                        <HistoryIcon size={16} /> History
                    </button>
                )}
                {view !== 'form' && (
                    <button onClick={() => setView('form')} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition shadow-sm">
                        <ArrowLeft size={16} /> New Analysis
                    </button>
                )}
            </div>

            {view === 'form' && (
                <form onSubmit={handleAnalyze} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col gap-6 w-full max-w-4xl shrink-0">
                    <p className="text-gray-500 mb-2">Paste a Job Description (JD) to generate a targeted preparation plan, extract key skills, and get expected interview questions offline.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Building size={16} /> Company Name
                            </label>
                            <input value={company} onChange={e => setCompany(e.target.value)} type="text" className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition" placeholder="e.g. Google" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Briefcase size={16} /> Role
                            </label>
                            <input value={role} onChange={e => setRole(e.target.value)} type="text" className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition" placeholder="e.g. Frontend Engineer" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <FileText size={16} /> Job Description *
                        </label>
                        <textarea value={jdText} onChange={e => { setJdText(e.target.value); setValidationWarning(''); }} required rows={8} className={`px-4 py-3 border ${validationWarning ? 'border-red-400 focus:ring-red-400' : 'border-gray-300 focus:ring-primary'} rounded-md focus:outline-none focus:ring-2 focus:border-transparent transition resize-y font-mono text-sm text-gray-700`} placeholder="Paste full JD text here..."></textarea>
                        {validationWarning && <p className="text-red-500 text-xs font-medium bg-red-50 p-2 rounded-md">{validationWarning}</p>}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-gray-100 mt-2">
                        <button type="submit" disabled={!jdText.trim()} className="px-6 py-3 bg-primary text-white font-medium rounded-md hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm">
                            <Search size={18} /> Analyze JD
                        </button>
                    </div>
                </form>
            )}

            {view === 'history' && <HistoryListView onSelect={res => { setActiveResult(res); setView('results'); }} />}

            {view === 'results' && activeResult && <ResultsView result={activeResult} />}
        </div>
    );
}

function HistoryListView({ onSelect }) {
    const [history, setHistory] = useState([]);
    const [hasCorruption, setHasCorruption] = useState(false);

    useEffect(() => {
        const rawHistory = getHistory();
        const validHistory = [];
        let corruptCount = 0;

        for (const item of rawHistory) {
            // Very basic strict schema validation for critical new fields ensuring it's not from v1
            if (!item.id || !item.plan7Days || !item.extractedSkills) {
                corruptCount++;
                continue;
            }
            validHistory.push(item);
        }

        if (corruptCount > 0) setHasCorruption(true);
        setHistory(validHistory);
    }, []);

    if (history.length === 0) {
        return (
            <div className="bg-white rounded-xl border border-dashed border-gray-300 shadow-sm p-12 flex flex-col items-center text-center max-w-4xl">
                {hasCorruption && (
                    <div className="mb-6 bg-red-50 text-red-600 px-4 py-2 rounded-md text-sm font-medium">
                        One or more saved entries couldn't be loaded (corrupted or older version). Create a new analysis.
                    </div>
                )}
                <HistoryIcon size={48} className="text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No history found</h3>
                <p className="text-gray-500 max-w-sm">You haven't analyzed any job descriptions yet. Go back and run your first analysis.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            {hasCorruption && (
                <div className="bg-orange-50 text-orange-700 px-4 py-3 border border-orange-200 rounded-lg text-sm font-medium flex items-center gap-2">
                    <Info size={16} /> One or more saved entries couldn't be loaded and were skipped. Create a new analysis.
                </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {history.map(item => (
                    <div key={item.id} onClick={() => onSelect(item)} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col justify-between gap-6 cursor-pointer hover:border-primary/40 hover:shadow-md transition group">
                        <div className="flex flex-col">
                            <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2">
                                {item.role || 'Unknown Role'}
                            </h3>
                            <div className="flex items-center gap-1.5 text-gray-600 font-medium text-sm mb-3">
                                <Building size={14} className="text-gray-400" /> {item.company || 'Unknown Company'}
                            </div>
                            <p className="text-xs text-gray-400 flex items-center gap-1.5">
                                <Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Score</span>
                                <span className="text-xl font-bold text-primary">{item.finalScore || item.baseScore}/100</span>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowLeft size={16} className="rotate-180" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ResultsView({ result: initialResult }) {
    const [result, setResult] = useState(initialResult);

    // Sync result if prop changes
    useEffect(() => {
        setResult(initialResult);
    }, [initialResult]);

    // Compute finalScore strictly from baseScore
    const liveScore = React.useMemo(() => {
        let s = result.baseScore !== undefined ? result.baseScore : 35; // Safe default
        if (result.skillConfidenceMap) {
            for (const val of Object.values(result.skillConfidenceMap)) {
                if (val === 'know') s += 2;
                if (val === 'practice') s -= 2;
            }
        }
        return Math.max(0, Math.min(100, s));
    }, [result]);

    const toggleSkill = (skill) => {
        const freshResult = { ...result };
        const current = freshResult.skillConfidenceMap?.[skill] || 'practice';
        const nextVal = current === 'know' ? 'practice' : 'know';

        // Safety check initialization
        if (!freshResult.skillConfidenceMap) freshResult.skillConfidenceMap = {};
        freshResult.skillConfidenceMap[skill] = nextVal;

        freshResult.finalScore = liveScore;
        freshResult.updatedAt = new Date().toISOString();

        setResult(freshResult);
        updateHistoryEntry(freshResult);
    };

    const handleCopyPlan = () => {
        const text = (result.plan7Days || []).map(d => `${d.day} - ${d.focus}\n${d.tasks.join('\n')}`).join('\n\n');
        navigator.clipboard.writeText(text);
    };

    const handleCopyChecklist = () => {
        let text = "";
        const listToUse = result.roundMapping || result.checklist;
        for (const rm of listToUse) {
            text += `--- ${rm.roundTitle || rm.round} ---\n`;
            const items = rm.focusAreas || rm.items || [];
            text += items.map(i => `[ ] ${i}`).join('\n') + '\n\n';
        }
        navigator.clipboard.writeText(text);
    };

    const handleCopyQuestions = () => {
        const text = result.questions.map((q, i) => `${i + 1}. ${q}`).join('\n');
        navigator.clipboard.writeText(text);
    };

    const handleDownloadTxt = () => {
        let text = `Placement Prep Analysis - ${result.role} at ${result.company}\n`;
        text += `Score: ${liveScore}/100\n\n`;

        text += `=== KEY SKILLS ===\n`;
        for (const [cat, skills] of Object.entries(result.extractedSkills)) {
            text += `${cat}: ${skills.map(s => `${s} (${result.skillConfidenceMap?.[s] || 'practice'})`).join(', ')}\n`;
        }

        text += `\n=== ROUND CHECKLIST ===\n`;
        const listToUse = result.roundMapping || result.checklist;
        for (const rm of listToUse) {
            text += `\n[ ${rm.roundTitle || rm.round} ]\n`;
            const items = rm.focusAreas || rm.items || [];
            text += items.map(i => `- ${i}`).join('\n') + '\n';
        }

        text += `\n=== 7-DAY PLAN ===\n`;
        text += (result.plan7Days || []).map(d => `${d.day} | ${d.focus}: \n   ${d.tasks.join('\n   ')}`).join('\n\n');

        text += `\n\n=== 10 LIKELY QUESTIONS ===\n`;
        text += result.questions.map((q, i) => `${i + 1}. ${q}`).join('\n');

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `PrepPlan_${result.company}_${result.role}.txt`.replace(/\s+/g, '_');
        a.click();
        URL.revokeObjectURL(url);
    };

    const weakSkills = [];
    if (result.skillConfidenceMap) {
        for (const [sk, conf] of Object.entries(result.skillConfidenceMap)) {
            if (conf === 'practice') weakSkills.push(sk);
        }
    }
    const topWeakSkills = weakSkills.slice(0, 3);

    return (
        <div className="space-y-8 pb-12 w-full max-w-5xl">
            {/* Header card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">
                        {result.role || 'Unknown Role'} <span className="text-gray-400 font-normal">at</span> {result.company || 'Unknown Company'}
                    </h1>
                    <p className="text-gray-500 text-sm flex items-center gap-2">
                        <Calendar size={14} /> Analyzed on {new Date(result.createdAt).toLocaleString()}
                    </p>
                </div>
                <div className="bg-primary/5 border border-primary/20 px-6 py-4 rounded-xl flex flex-col items-center min-w-[140px] shrink-0">
                    <span className="text-xs uppercase tracking-wider text-primary font-bold mb-1">Live Score</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-extrabold text-gray-900">{liveScore}</span>
                        <span className="text-sm text-gray-500 font-medium">/100</span>
                    </div>
                </div>
            </div>

            {/* Company Intel Card */}
            {result.companyIntel && (
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-6">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Estimated Size</span>
                        <span className="text-lg font-bold text-gray-900">{result.companyIntel.size}</span>
                    </div>
                    <div className="flex flex-col border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:px-6">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Likely Industry</span>
                        <span className="text-lg font-bold text-gray-900">{result.companyIntel.industry}</span>
                    </div>
                    <div className="flex flex-col md:pl-6">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Typical Hiring Focus</span>
                        <span className="text-sm font-medium text-gray-700 leading-snug">{result.companyIntel.hiringFocus}</span>
                    </div>
                </div>
            )}
            {result.companyIntel && (
                <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1.5 mt-[-1rem]">
                    <Info size={12} />
                    Demo Mode: Company intel generated heuristically.
                </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left column */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Round-wise Plan */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8">
                        <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                            <h3 className="text-xl font-bold text-gray-900">Dynamic Round Mapping</h3>
                            <button onClick={handleCopyChecklist} className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-primary transition bg-gray-50 hover:bg-primary/10 px-3 py-1.5 rounded-lg border border-gray-200">
                                <Copy size={14} /> Copy Rounds
                            </button>
                        </div>
                        <div className="space-y-8">
                            {(result.roundMapping || []).map((rm, idx, arr) => (
                                <div key={idx} className="relative pl-8">
                                    {/* Timeline line */}
                                    {idx !== arr.length - 1 && <div className="absolute left-[7px] top-6 bottom-[-32px] w-[2px] bg-gray-100"></div>}
                                    {/* Dot */}
                                    <div className="absolute w-4 h-4 bg-white border-[3px] border-primary rounded-full left-0 top-1"></div>

                                    <h4 className="text-lg font-bold text-gray-900 mb-1">{rm.round}</h4>
                                    {/* Why it matters explanation */}
                                    <p className="text-sm text-indigo-700 bg-indigo-50 px-3 py-2 rounded-md font-medium mb-4 italic">
                                        Why it matters: {rm.whyItMatters}
                                    </p>

                                    <ul className="space-y-3">
                                        {(rm.focusAreas || []).map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-700">
                                                <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 10 likely questions */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8">
                        <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                            <h3 className="text-xl font-bold text-gray-900">10 Likely Interview Questions</h3>
                            <button onClick={handleCopyQuestions} className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-primary transition bg-gray-50 hover:bg-primary/10 px-3 py-1.5 rounded-lg border border-gray-200">
                                <Copy size={14} /> Copy Questions
                            </button>
                        </div>
                        <div className="space-y-4">
                            {(result.questions || []).map((q, i) => (
                                <div key={i} className="p-4 bg-gray-50 border border-gray-100 hover:border-gray-200 transition rounded-xl text-sm text-gray-800 font-medium flex gap-4 shadow-sm">
                                    <div className="w-6 h-6 shrink-0 bg-white shadow-sm border border-gray-200 rounded-full flex items-center justify-center text-xs text-gray-500 mt-0.5">{i + 1}</div>
                                    <span className="leading-relaxed text-base">{q}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Right column */}
                <div className="space-y-8">

                    {/* Key Skills */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-5">Key Skills Extracted</h3>
                        <div className="space-y-6">
                            {Object.entries(result.extractedSkills).map(([cat, skills]) => (
                                <div key={cat}>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{cat}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {(skills || []).map((skill, i) => {
                                            const isKnown = result.skillConfidenceMap?.[skill] === 'know';
                                            return (
                                                <button
                                                    key={i}
                                                    onClick={() => toggleSkill(skill)}
                                                    className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-md text-sm font-semibold transition-colors ${isKnown
                                                        ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                                                        : 'bg-primary/5 text-gray-600 border-gray-200 hover:border-primary/40'
                                                        }`}
                                                >
                                                    <div className={`w-2 h-2 rounded-full ${isKnown ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                    {skill}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-gray-400 mt-4 text-center">Click rules to mark as known. Live score updates automatically.</p>
                    </div>

                    {/* 7-day plan */}
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-lg font-bold text-gray-900">7-Day Plan</h3>
                            <button onClick={handleCopyPlan} className="text-gray-400 hover:text-primary transition" title="Copy text">
                                <Copy size={16} />
                            </button>
                        </div>
                        <div className="space-y-5">
                            {(result.plan7Days || []).map((day, i) => (
                                <div key={i} className="flex flex-col border-l-2 border-gray-100 pl-4 py-1">
                                    <span className="text-xs font-bold text-primary mb-1 tracking-wide uppercase">{day.day}</span>
                                    <span className="font-bold text-gray-900 text-sm mb-1.5">{day.focus || day.title}</span>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {Array.isArray(day.tasks) ? day.tasks.join(', ') : day.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Action Next Box */}
                    <div className="bg-indigo-50 rounded-xl border border-indigo-100 shadow-sm p-6">
                        <div className="flex items-center gap-2 text-indigo-900 font-bold mb-3">
                            <Zap size={18} className="text-indigo-600 fill-indigo-600" /> Action Next
                        </div>
                        {topWeakSkills.length > 0 ? (
                            <p className="text-indigo-800 text-sm mb-4 leading-relaxed">
                                Your top areas to practice are <span className="font-bold">{topWeakSkills.join(', ')}</span>.
                            </p>
                        ) : (
                            <p className="text-indigo-800 text-sm mb-4 leading-relaxed">
                                You're in great shape! Keep practicing mock interviews to stay sharp.
                            </p>
                        )}
                        <button className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition">
                            Start Day 1 Plan Now
                        </button>
                    </div>

                    {/* Master Download */}
                    <button onClick={handleDownloadTxt} className="w-full flex justify-center items-center gap-2 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold rounded-xl shadow-sm transition">
                        <Download size={18} /> Download Full Plan as TXT
                    </button>

                </div>
            </div>
        </div>
    );
}
/* eslint-enable react/prop-types */
