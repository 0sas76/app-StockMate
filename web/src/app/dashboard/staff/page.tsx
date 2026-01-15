'use client';

import { useState } from 'react';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Shield, ShieldCheck, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from '@/components/ui/label';

// Sample staff data
const staffList = [
    {
        id: '1',
        name: 'Ani Wulandari',
        email: 'ani@stockmate.id',
        phone: '+6281234567890',
        role: 'staff',
        permissions: ['pos', 'inventory'],
        isActive: true,
        lastLogin: '2024-01-15 10:30',
        avatar: null,
    },
    {
        id: '2',
        name: 'Rudi Hartono',
        email: 'rudi@stockmate.id',
        phone: '+6281234567891',
        role: 'staff',
        permissions: ['pos'],
        isActive: true,
        lastLogin: '2024-01-14 18:45',
        avatar: null,
    },
    {
        id: '3',
        name: 'Siti Nurhaliza',
        email: 'siti@stockmate.id',
        phone: '+6281234567892',
        role: 'staff',
        permissions: ['pos', 'inventory', 'reports'],
        isActive: false,
        lastLogin: '2024-01-10 09:00',
        avatar: null,
    },
];

const permissionLabels: Record<string, string> = {
    pos: 'Kasir (POS)',
    inventory: 'Inventaris',
    reports: 'Laporan',
};

export default function StaffPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    const filteredStaff = staffList.filter(
        (staff) =>
            staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            staff.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Staff</h1>
                    <p className="text-muted-foreground">
                        Kelola akun staff dan hak akses
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Tambah Staff
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Staff Baru</DialogTitle>
                            <DialogDescription>
                                Undang staff baru ke toko Anda. Email akan dikirimkan untuk aktivasi akun.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="staffName">Nama Lengkap</Label>
                                <Input id="staffName" placeholder="Nama staff" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="staffEmail">Email</Label>
                                <Input id="staffEmail" type="email" placeholder="email@example.com" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="staffPhone">Nomor Telepon</Label>
                                <Input id="staffPhone" placeholder="+62..." />
                            </div>
                            <div className="grid gap-2">
                                <Label>Hak Akses</Label>
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(permissionLabels).map(([key, label]) => (
                                        <Badge key={key} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                                            {label}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Batal
                            </Button>
                            <Button onClick={() => setIsAddDialogOpen(false)}>
                                Kirim Undangan
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Staff
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{staffList.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Aktif
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {staffList.filter((s) => s.isActive).length}
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Nonaktif
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-muted-foreground">
                            {staffList.filter((s) => !s.isActive).length}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Cari nama atau email..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Staff Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredStaff.map((staff) => {
                    const initials = staff.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2);

                    return (
                        <Card key={staff.id} className={!staff.isActive ? 'opacity-60' : ''}>
                            <CardContent className="pt-6">
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-4">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage src={staff.avatar || undefined} />
                                            <AvatarFallback className="bg-primary text-primary-foreground">
                                                {initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <h3 className="font-semibold">{staff.name}</h3>
                                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                {staff.role === 'owner' ? (
                                                    <ShieldCheck className="h-3 w-3" />
                                                ) : (
                                                    <Shield className="h-3 w-3" />
                                                )}
                                                <span className="capitalize">{staff.role}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Hapus
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                <div className="mt-4 space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Mail className="h-4 w-4" />
                                        <span>{staff.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Phone className="h-4 w-4" />
                                        <span>{staff.phone}</span>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-1">
                                    {staff.permissions.map((perm) => (
                                        <Badge key={perm} variant="secondary" className="text-xs">
                                            {permissionLabels[perm]}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="mt-4 flex items-center justify-between">
                                    <Badge variant={staff.isActive ? 'default' : 'secondary'}>
                                        {staff.isActive ? 'Aktif' : 'Nonaktif'}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                        Login: {staff.lastLogin}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
