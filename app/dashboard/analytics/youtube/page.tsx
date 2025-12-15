// src/app/dashboard/analytics/youtube/page.tsx

"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { DashboardHeader } from "@/components/dashboard-header"
import { getYouTubeAnalytics, DailyAnalytics } from "@/lib/auth-client" // NEW API FUNCTION
import { formatDate } from "@/lib/fomdate" // Assume you have a utility to format dates

// Example helper component for basic stat card
const StatCard = ({ title, value, unit, color = "text-primary" }: { title: string, value: number, unit: string, color?: string }) => (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className={`text-2xl font-bold ${color}`}>{value.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground">{unit}</p>
    </div>
)


export default function YouTubeAnalyticsPage() {
    const [analyticsData, setAnalyticsData] = useState<DailyAnalytics[]>([]);
    const [channelName, setChannelName] = useState("Loading Channel...");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await getYouTubeAnalytics();
                setChannelName(response.channelName);
                setAnalyticsData(response.data);
                
                if (response.data.length === 0) {
                     setError("No analytics data found for this period.");
                }

            } catch (err: any) {
                console.error("Failed to fetch YouTube analytics:", err);
                // Handle 404 (Not connected) error specifically
                if (err.message.includes("not connected")) {
                    setError("YouTube account is not connected. Please connect it first.");
                } else {
                    setError(err.message || "An unknown error occurred while fetching data.");
                }
                setAnalyticsData([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);
    
    // Calculate total KPIs for the summary cards (optional but helpful)
    const totals = analyticsData.reduce((acc, current) => {
        acc.views += current.views;
        acc.subscribersGained += current.subscribersGained;
        acc.watchTimeMinutes += current.watchTimeMinutes;
        acc.likes += current.likes;
        return acc;
    }, { views: 0, subscribersGained: 0, watchTimeMinutes: 0, likes: 0 });


    return (
        <ProtectedRoute requireUserType>
            <div className="min-h-screen bg-background">
                <DashboardHeader />

                <main className="container mx-auto px-4 py-8">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-3xl font-bold">YouTube Analytics: {channelName}</h2>
                        <button 
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 transition-colors"
                            // Sync Logic can be added here if needed
                        >
                            Sync Data Now
                        </button>
                    </div>

                    {isLoading && (
                        <div className="flex justify-center py-12">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                        </div>
                    )}
                    
                    {error && (
                        <div className="rounded-lg border border-red-500 bg-red-50 p-6 text-red-700">
                             <p className="font-semibold mb-2">Error Fetching Data</p>
                            <p>{error}</p>
                            {error.includes("not connected") && (
                                <p className="mt-2 text-sm">Please go to the Connect Accounts page to link your channel.</p>
                            )}
                        </div>
                    )}

                    {!isLoading && !error && (
                        <>
                            {/* Summary KPI Cards */}
                            <div className="grid gap-4 md:grid-cols-4 mb-8">
                                <StatCard title="Total Views (Last 90 Days)" value={totals.views} unit="Views" color="text-red-600"/>
                                <StatCard title="Total Subscribers Gained" value={totals.subscribersGained} unit="Subscribers"/>
                                <StatCard title="Total Watch Time" value={Math.round(totals.watchTimeMinutes / 60)} unit="Hours"/>
                                <StatCard title="Total Likes" value={totals.likes} unit="Likes"/>
                            </div>
                            
                            {/* Detailed Daily Data Table */}
                            <div className="rounded-lg border overflow-x-auto bg-card shadow-lg">
                                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">Date</th>
                                            <th scope="col" className="px-6 py-3">Views</th>
                                            <th scope="col" className="px-6 py-3">Subscribers Gained</th>
                                            <th scope="col" className="px-6 py-3">Watch Time (Min)</th>
                                            <th scope="col" className="px-6 py-3">Likes</th>
                                            <th scope="col" className="px-6 py-3">Comments</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {analyticsData.map((day) => (
                                            <tr key={day.date} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                                    {day.date} {/* Assume formatDate is available */}
                                                </th>
                                                <td className="px-6 py-4">{day.views.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.subscribersGained.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.watchTimeMinutes.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.likes.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.comments.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </main>
            </div>
        </ProtectedRoute>
    )
}