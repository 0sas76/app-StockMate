import { Sidebar } from '@/components/layout';
import { Header } from '@/components/layout';
import { Toaster } from '@/components/ui/toaster';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar - Hidden on mobile */}
            <div className="hidden md:block">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="md:pl-64">
                <Header />
                <main className="p-4 md:p-6">{children}</main>
            </div>
            <Toaster />
        </div>
    );
}
