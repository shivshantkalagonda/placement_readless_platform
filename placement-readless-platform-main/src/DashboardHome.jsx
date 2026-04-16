import React from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import { Calendar, Play, CheckCircle2 } from 'lucide-react'

// Mock Data for Radar Chart
const skillData = [
    { subject: 'DSA', A: 75, fullMark: 100 },
    { subject: 'System Design', A: 60, fullMark: 100 },
    { subject: 'Communication', A: 80, fullMark: 100 },
    { subject: 'Resume', A: 85, fullMark: 100 },
    { subject: 'Aptitude', A: 70, fullMark: 100 },
]

// Custom Card Components (Lightweight Shadcn-style)
const Card = ({ children, className = '' }) => (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className}`}>
        {children}
    </div>
)
const CardHeader = ({ children, className = '' }) => (
    <div className={`p-6 pb-0 ${className}`}>{children}</div>
)
const CardTitle = ({ children, className = '' }) => (
    <h3 className={`font-semibold leading-none tracking-tight text-lg ${className}`}>{children}</h3>
)
const CardContent = ({ children, className = '' }) => (
    <div className={`p-6 ${className}`}>{children}</div>
)

export default function DashboardHome() {
    const readinessScore = 72;
    const circumference = 2 * Math.PI * 40; // r=40
    const strokeDashoffset = circumference - (readinessScore / 100) * circumference;

    return (
        <div className="h-full flex flex-col space-y-6 pb-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
                <p className="text-gray-500">Track your placement preparation progress.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Overall Readiness */}
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Readiness</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center pt-6">
                        <div className="relative w-40 h-40">
                            {/* Background Circle */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="80"
                                    cy="80"
                                    r="40"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    className="text-gray-100"
                                />
                                {/* Progress Circle */}
                                <circle
                                    cx="80"
                                    cy="80"
                                    r="40"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="transparent"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    className="text-primary transition-all duration-1000 ease-in-out"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-gray-900">{readinessScore}</span>
                                <span className="text-xs text-gray-500 font-medium">/100</span>
                            </div>
                        </div>
                        <p className="mt-4 text-sm font-medium text-gray-600">Readiness Score</p>
                    </CardContent>
                </Card>

                {/* Skill Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle>Skill Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                    <PolarGrid stroke="#e5e7eb" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name="Skills"
                                        dataKey="A"
                                        stroke="hsl(245, 58%, 51%)"
                                        fill="hsl(245, 58%, 51%)"
                                        fillOpacity={0.3}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Continue Practice */}
                <Card>
                    <CardHeader>
                        <CardTitle>Continue Practice</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mt-4">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="font-semibold text-gray-900">Dynamic Programming</h4>
                                <span className="text-sm text-gray-500 text-right">3/10 completed</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                                <div className="bg-primary h-2 rounded-full" style={{ width: '30%' }}></div>
                            </div>
                            <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-primary text-white rounded-lg hover:bg-opacity-90 transition font-medium text-sm">
                                <Play size={16} />
                                Continue Module
                            </button>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    {/* Weekly Goals */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Weekly Goals</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mt-4">
                                <div className="flex justify-between items-center mb-2 text-sm">
                                    <span className="font-medium text-gray-700">Problems Solved</span>
                                    <span className="text-gray-500 font-medium">12/20 this week</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>

                                {/* Activity Days */}
                                <div className="flex justify-between items-center px-2">
                                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
                                        const isActive = [true, true, false, true, false, false, false][i]; // Mock active days
                                        return (
                                            <div key={i} className="flex flex-col items-center gap-1.5">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border ${isActive ? 'bg-primary/10 text-primary border-primary/20' : 'bg-gray-50 text-gray-400 border-gray-100'}`}>
                                                    {isActive ? <CheckCircle2 size={16} className="text-primary" /> : day}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Assessments */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Upcoming Assessments</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="mt-4 space-y-4">
                                {[
                                    { title: 'DSA Mock Test', time: 'Tomorrow, 10:00 AM' },
                                    { title: 'System Design Review', time: 'Wed, 2:00 PM' },
                                    { title: 'HR Interview Prep', time: 'Friday, 11:00 AM' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                            <Calendar size={18} />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">{item.title}</h4>
                                            <p className="text-sm text-gray-500 mt-0.5">{item.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </div>
    )
}
