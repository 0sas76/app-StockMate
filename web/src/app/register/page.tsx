'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Store, Mail, Lock, User, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        storeName: '',
        storeAddress: '',
    });
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!formData.fullName || !formData.email || !formData.password || !formData.storeName) {
            setError('Semua field wajib diisi');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password minimal 6 karakter');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Password tidak cocok');
            return;
        }

        setLoading(true);

        try {
            // Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                formData.email,
                formData.password
            );

            // Update user profile
            await updateProfile(userCredential.user, {
                displayName: formData.fullName,
            });

            // Save additional user data to Firestore
            await setDoc(doc(db, 'users', userCredential.user.uid), {
                fullName: formData.fullName,
                email: formData.email,
                storeName: formData.storeName,
                storeAddress: formData.storeAddress,
                role: 'owner',
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            // Redirect to dashboard
            router.push('/dashboard');
        } catch (error: any) {
            console.error('Error registering:', error);
            if (error.code === 'auth/email-already-in-use') {
                setError('Email sudah terdaftar');
            } else if (error.code === 'auth/invalid-email') {
                setError('Format email tidak valid');
            } else if (error.code === 'auth/weak-password') {
                setError('Password terlalu lemah');
            } else {
                setError('Gagal membuat akun. Silakan coba lagi.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
            <div className="w-full max-w-md">
                <div className="bg-card rounded-2xl shadow-2xl p-8 space-y-6">
                    {/* Logo & Title */}
                    <div className="text-center space-y-2">
                        <div className="flex justify-center">
                            <div className="bg-primary rounded-2xl p-4">
                                <Store className="h-8 w-8 text-primary-foreground" />
                            </div>
                        </div>
                        <h1 className="text-2xl font-bold">Buat Akun</h1>
                        <p className="text-muted-foreground text-sm">
                            Daftarkan toko Anda di StockMate
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-destructive/10 border border-destructive rounded-lg p-3">
                            <p className="text-sm text-destructive text-center">{error}</p>
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleRegister} className="space-y-4">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="fullName">Nama Lengkap</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="fullName"
                                    type="text"
                                    placeholder="Masukkan nama lengkap"
                                    className="pl-10"
                                    value={formData.fullName}
                                    onChange={(e) =>
                                        setFormData({ ...formData, fullName: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="nama@example.com"
                                    className="pl-10"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Minimal 6 karakter"
                                    className="pl-10"
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({ ...formData, password: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Ulangi password"
                                    className="pl-10"
                                    value={formData.confirmPassword}
                                    onChange={(e) =>
                                        setFormData({ ...formData, confirmPassword: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Store Name */}
                        <div className="space-y-2">
                            <Label htmlFor="storeName">Nama Toko</Label>
                            <div className="relative">
                                <Store className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="storeName"
                                    type="text"
                                    placeholder="Masukkan nama toko"
                                    className="pl-10"
                                    value={formData.storeName}
                                    onChange={(e) =>
                                        setFormData({ ...formData, storeName: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Store Address */}
                        <div className="space-y-2">
                            <Label htmlFor="storeAddress">Alamat Toko</Label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="storeAddress"
                                    type="text"
                                    placeholder="Alamat lengkap toko (opsional)"
                                    className="pl-10"
                                    value={formData.storeAddress}
                                    onChange={(e) =>
                                        setFormData({ ...formData, storeAddress: e.target.value })
                                    }
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            disabled={loading}
                        >
                            {loading ? 'Mendaftar...' : 'Daftar'}
                        </Button>
                    </form>

                    {/* Login Link */}
                    <div className="text-center text-sm text-muted-foreground">
                        Sudah punya akun?{' '}
                        <Link href="/login" className="text-primary hover:underline font-medium">
                            Masuk
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
