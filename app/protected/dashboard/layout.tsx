import DashboardSidebar from "./DashboardSidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black">
            {/* Sidebar */}
            <DashboardSidebar />

            {/* Main content */}
            <div className="flex-1 flex flex-col min-h-screen lg:pl-[260px]">
                <div className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-20 lg:pt-10 pb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    {children}
                </div>
            </div>
        </div>
    );
}
