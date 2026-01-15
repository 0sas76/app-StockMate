'use client';

import { Store, Bell, Shield, Palette, CreditCard, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Pengaturan</h1>
                <p className="text-muted-foreground">
                    Kelola pengaturan toko dan preferensi Anda
                </p>
            </div>

            <Tabs defaultValue="store" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4 lg:w-[600px]">
                    <TabsTrigger value="store" className="flex items-center gap-2">
                        <Store className="h-4 w-4" />
                        <span className="hidden sm:inline">Toko</span>
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="flex items-center gap-2">
                        <Bell className="h-4 w-4" />
                        <span className="hidden sm:inline">Notifikasi</span>
                    </TabsTrigger>
                    <TabsTrigger value="security" className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        <span className="hidden sm:inline">Keamanan</span>
                    </TabsTrigger>
                    <TabsTrigger value="billing" className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        <span className="hidden sm:inline">Billing</span>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="store" className="space-y-4">
                    {/* Store Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Toko</CardTitle>
                            <CardDescription>
                                Informasi dasar tentang toko Anda
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="storeName">Nama Toko</Label>
                                    <Input id="storeName" defaultValue="Toko Sejahtera" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="storePhone">Nomor Telepon</Label>
                                    <Input id="storePhone" defaultValue="+6221-1234567" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="storeEmail">Email</Label>
                                <Input id="storeEmail" type="email" defaultValue="toko@sejahtera.id" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="storeAddress">Alamat</Label>
                                <Input id="storeAddress" defaultValue="Jl. Merdeka No. 123, Jakarta Selatan" />
                            </div>
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label htmlFor="storeCity">Kota</Label>
                                    <Input id="storeCity" defaultValue="Jakarta Selatan" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="storeProvince">Provinsi</Label>
                                    <Input id="storeProvince" defaultValue="DKI Jakarta" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="storePostal">Kode Pos</Label>
                                    <Input id="storePostal" defaultValue="12345" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Store Settings */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pengaturan Toko</CardTitle>
                            <CardDescription>
                                Konfigurasi operasional toko
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="taxRate">Tarif Pajak (%)</Label>
                                    <Input id="taxRate" type="number" defaultValue="11" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lowStock">Batas Stok Menipis</Label>
                                    <Input id="lowStock" type="number" defaultValue="10" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="receiptFooter">Footer Struk</Label>
                                <Input
                                    id="receiptFooter"
                                    defaultValue="Terima kasih telah berbelanja!"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end">
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Simpan Perubahan
                        </Button>
                    </div>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Preferensi Notifikasi</CardTitle>
                            <CardDescription>
                                Pilih notifikasi yang ingin Anda terima
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div>
                                    <p className="font-medium">Notifikasi Stok Menipis</p>
                                    <p className="text-sm text-muted-foreground">
                                        Terima notifikasi saat stok produk di bawah batas minimum
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    Aktif
                                </Button>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div>
                                    <p className="font-medium">Laporan Harian</p>
                                    <p className="text-sm text-muted-foreground">
                                        Terima ringkasan penjualan harian via email
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    Nonaktif
                                </Button>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border p-4">
                                <div>
                                    <p className="font-medium">Notifikasi Transaksi</p>
                                    <p className="text-sm text-muted-foreground">
                                        Terima notifikasi real-time untuk setiap transaksi
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    Aktif
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Keamanan Akun</CardTitle>
                            <CardDescription>
                                Kelola keamanan akun Anda
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="currentPassword">Password Saat Ini</Label>
                                <Input id="currentPassword" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="newPassword">Password Baru</Label>
                                <Input id="newPassword" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                                <Input id="confirmPassword" type="password" />
                            </div>
                            <Button>Ubah Password</Button>

                            <Separator className="my-6" />

                            <div>
                                <h3 className="mb-2 font-semibold">Autentikasi Dua Faktor</h3>
                                <p className="mb-4 text-sm text-muted-foreground">
                                    Tambahkan lapisan keamanan ekstra ke akun Anda
                                </p>
                                <Button variant="outline">Aktifkan 2FA</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="billing" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Paket Langganan</CardTitle>
                            <CardDescription>
                                Kelola paket langganan StockMate Anda
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-lg border border-primary bg-primary/5 p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold text-primary">Paket Pro</p>
                                        <p className="text-sm text-muted-foreground">
                                            Akses penuh ke semua fitur
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold">Rp 99.000</p>
                                        <p className="text-sm text-muted-foreground">/bulan</p>
                                    </div>
                                </div>
                                <Separator className="my-4" />
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Periode saat ini</span>
                                    <span>15 Jan 2024 - 15 Feb 2024</span>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <Button variant="outline">Ubah Paket</Button>
                                <Button variant="outline" className="text-destructive">
                                    Batalkan Langganan
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
