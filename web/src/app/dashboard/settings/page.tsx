'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Phone, MapPin, Store, Save, Camera } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
    const { toast } = useToast();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        displayName: '',
        email: '',
        phone: '',
        address: '',
        storeName: '',
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setFormData({
                    displayName: currentUser.displayName || '',
                    email: currentUser.email || '',
                    phone: currentUser.phoneNumber || '',
                    address: '',
                    storeName: 'Toko Sejahtera',
                });
            }
        });

        return () => unsubscribe();
    }, []);

    const handleSave = async () => {
        if (!user) return;

        setLoading(true);
        try {
            // Update display name in Firebase Auth
            await updateProfile(user, {
                displayName: formData.displayName,
            });

            toast({
                title: 'Berhasil',
                description: 'Profil berhasil diperbarui',
            });
        } catch (error) {
            console.error('Error updating profile:', error);
            toast({
                title: 'Error',
                description: 'Gagal memperbarui profil',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center h-96">
                <p className="text-muted-foreground">Loading...</p>
            </div>
        );
    }

    const initials = (formData.displayName || formData.email?.split('@')[0] || 'U')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Pengaturan</h1>
                <p className="text-muted-foreground">
                    Kelola profil dan informasi toko Anda
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Profile Card */}
                <Card className="md:col-span-1">
                    <CardHeader>
                        <CardTitle>Foto Profil</CardTitle>
                        <CardDescription>
                            Foto profil Anda
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center gap-4">
                        <div className="relative">
                            <Avatar className="h-32 w-32">
                                <AvatarImage src={user.photoURL || undefined} />
                                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                                    {initials}
                                </AvatarFallback>
                            </Avatar>
                            <Button
                                size="icon"
                                variant="secondary"
                                className="absolute bottom-0 right-0 rounded-full"
                            >
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="text-center">
                            <p className="font-medium">{formData.displayName || 'User'}</p>
                            <p className="text-sm text-muted-foreground">{formData.email}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Profile Information */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle>Informasi Profil</CardTitle>
                        <CardDescription>
                            Perbarui informasi pribadi Anda
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="displayName">Nama Lengkap</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="displayName"
                                        className="pl-10"
                                        value={formData.displayName}
                                        onChange={(e) =>
                                            setFormData({ ...formData, displayName: e.target.value })
                                        }
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        className="pl-10"
                                        value={formData.email}
                                        disabled
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Email tidak dapat diubah
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Nomor Telepon</Label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="phone"
                                        className="pl-10"
                                        value={formData.phone}
                                        onChange={(e) =>
                                            setFormData({ ...formData, phone: e.target.value })
                                        }
                                        placeholder="+62..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="storeName">Nama Toko</Label>
                                <div className="relative">
                                    <Store className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="storeName"
                                        className="pl-10"
                                        value={formData.storeName}
                                        onChange={(e) =>
                                            setFormData({ ...formData, storeName: e.target.value })
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="address">Alamat</Label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="address"
                                    className="pl-10"
                                    value={formData.address}
                                    onChange={(e) =>
                                        setFormData({ ...formData, address: e.target.value })
                                    }
                                    placeholder="Alamat lengkap toko"
                                />
                            </div>
                        </div>

                        <Separator />

                        <div className="flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setFormData({
                                        displayName: user.displayName || '',
                                        email: user.email || '',
                                        phone: user.phoneNumber || '',
                                        address: '',
                                        storeName: 'Toko Sejahtera',
                                    });
                                }}
                            >
                                Reset
                            </Button>
                            <Button onClick={handleSave} disabled={loading}>
                                <Save className="mr-2 h-4 w-4" />
                                {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Additional Settings */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Keamanan</CardTitle>
                        <CardDescription>
                            Kelola password dan keamanan akun
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full">
                            Ubah Password
                        </Button>
                        <Button variant="outline" className="w-full">
                            Verifikasi Email
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Informasi Akun</CardTitle>
                        <CardDescription>
                            Detail akun Anda
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">UID:</span>
                            <span className="font-mono text-xs">{user.uid.slice(0, 20)}...</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Dibuat:</span>
                            <span>{new Date(user.metadata.creationTime).toLocaleDateString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Login Terakhir:</span>
                            <span>{new Date(user.metadata.lastSignInTime).toLocaleDateString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Email Verified:</span>
                            <span>{user.emailVerified ? '✅ Ya' : '❌ Tidak'}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
