'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Package,
    Tags,
    Receipt,
    Users,
    BarChart3,
    Settings,
    Store,
    LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const menuItems = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Produk',
        href: '/dashboard/products',
        icon: Package,
    },
    {
        title: 'Kategori',
        href: '/dashboard/categories',
        icon: Tags,
    },
    {
        title: 'Transaksi',
        href: '/dashboard/transactions',
        icon: Receipt,
    },
    {
        title: 'Staff',
        href: '/dashboard/staff',
        icon: Users,
    },
    {
        title: 'Laporan',
        href: '/dashboard/reports',
        icon: BarChart3,
    },
];

const bottomMenuItems = [
    {
        title: 'Pengaturan',
        href: '/dashboard/settings',
        icon: Settings,
    },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.push('/login');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card">
            <div className="flex h-full flex-col">
                {/* Logo */}
                <div className="flex h-16 items-center gap-2 border-b px-6">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                        <Store className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <span className="text-xl font-bold">StockMate</span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 p-4">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={isActive ? 'secondary' : 'ghost'}
                                    className={cn(
                                        'w-full justify-start gap-3',
                                        isActive && 'bg-primary/10 text-primary font-medium'
                                    )}
                                >
                                    <item.icon className="h-5 w-5" />
                                    {item.title}
                                </Button>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Menu */}
                <div className="border-t p-4">
                    {bottomMenuItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={isActive ? 'secondary' : 'ghost'}
                                    className={cn(
                                        'w-full justify-start gap-3',
                                        isActive && 'bg-primary/10 text-primary font-medium'
                                    )}
                                >
                                    <item.icon className="h-5 w-5" />
                                    {item.title}
                                </Button>
                            </Link>
                        );
                    })}
                    <Separator className="my-3" />
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={handleLogout}
                    >
                        <LogOut className="h-5 w-5" />
                        Keluar
                    </Button>
                </div>
            </div>
        </aside>
    );
}
