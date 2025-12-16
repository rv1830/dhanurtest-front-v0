// --- src/app/dashboard/analytics/instagram/page.tsx (NEW) ---
"use client"

import { useEffect, useState } from "react"
import { ProtectedRoute } from "@/components/protected-route"
import { DashboardHeader } from "@/components/dashboard-header"
import { getInstagramAnalytics, DailyInstagramAnalytics } from "@/lib/auth-client" // NEW API FUNCTION
// import { formatDate } from "@/lib/fomdate" 

// Example helper component for basic stat card
const StatCard = ({ title, value, unit, color = "text-primary" }: { title: string, value: number, unit: string, color?: string }) => (
    <div className="rounded-lg border bg-card p-4 shadow-sm">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className={`text-2xl font-bold ${color}`}>{value.toLocaleString()}</p>
        <p className="text-xs text-muted-foreground">{unit}</p>
    </div>
)


export default function InstagramAnalyticsPage() {
    const [analyticsData, setAnalyticsData] = useState<DailyInstagramAnalytics[]>([]);
    const [profileName, setProfileName] = useState("Loading Profile...");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await getInstagramAnalytics(); // 👈 NEW API CALL
                setProfileName(response.profileName || "Instagram");
                setAnalyticsData(response.data);
                
                if (response.data.length === 0) {
                    setError("No analytics data found for this period.");
                }

            } catch (err: any) {
                console.error("Failed to fetch Instagram analytics:", err);
                if (err.message.includes("not connected")) {
                    setError("Instagram account is not connected. Please connect it first.");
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
    
    const totals = analyticsData.reduce((acc, current) => {
        acc.reach += current.reach;
        acc.impressions += current.impressions;
        acc.profileViews += current.profileViews;
        acc.engagement += current.engagement;
        return acc;
    }, { reach: 0, impressions: 0, profileViews: 0, engagement: 0 });


    return (
        <ProtectedRoute requireUserType>
            <div className="min-h-screen bg-background">
                <DashboardHeader />

                <main className="container mx-auto px-4 py-8">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-3xl font-bold">Instagram Analytics: @{profileName}</h2>
                        <button 
                            className="rounded-lg bg-pink-600 px-4 py-2 text-sm text-white hover:bg-pink-700 transition-colors"
                            // Sync Logic can be added here
                        >
                            Sync Data Now
                        </button>
                    </div>

                    {/* ... (Loading/Error logic similar to YouTube page) ... */}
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
                                <p className="mt-2 text-sm">Please go to the Connect Accounts page to link your profile.</p>
                            )}
                        </div>
                    )}

                    {!isLoading && !error && (
                        <>
                            {/* Summary KPI Cards */}
                            <div className="grid gap-4 md:grid-cols-4 mb-8">
                                <StatCard title="Total Reach (Last 90 Days)" value={totals.reach} unit="Accounts" color="text-pink-600"/>
                                <StatCard title="Total Impressions" value={totals.impressions} unit="Views"/>
                                <StatCard title="Total Profile Views" value={totals.profileViews} unit="Views"/>
                                <StatCard title="Total Engagements" value={totals.engagement} unit="Actions"/>
                            </div>
                            
                            {/* Detailed Daily Data Table */}
                            <div className="rounded-lg border overflow-x-auto bg-card shadow-lg">
                                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">Date</th>
                                            <th scope="col" className="px-6 py-3">Reach</th>
                                            <th scope="col" className="px-6 py-3">Impressions</th>
                                            <th scope="col" className="px-6 py-3">Profile Views</th>
                                            <th scope="col" className="px-6 py-3">Engagement</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {analyticsData.map((day) => (
                                            <tr key={day.date} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                                    {day.date}
                                                </th>
                                                <td className="px-6 py-4">{day.reach.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.impressions.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.profileViews.toLocaleString()}</td>
                                                <td className="px-6 py-4">{day.engagement.toLocaleString()}</td>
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