'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, AlertTriangle } from 'lucide-react';
import { collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ClearDataPage() {
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState('');
    const { toast } = useToast();

    const clearAllData = async () => {
        const confirm = window.confirm(
            '⚠️ WARNING: Ini akan menghapus SEMUA data!\n\n' +
            'Data yang akan dihapus:\n' +
            '- Semua Produk\n' +
            '- Semua Kategori\n' +
            '- Semua Transaksi\n' +
            '- Semua Staff\n\n' +
            'Aksi ini TIDAK DAPAT DIBATALKAN!\n\n' +
            'Ketik "HAPUS SEMUA" untuk konfirmasi:'
        );

        if (!confirm) return;

        const doubleConfirm = window.prompt('Ketik "HAPUS SEMUA" untuk konfirmasi:');
        if (doubleConfirm !== 'HAPUS SEMUA') {
            toast({
                title: 'Dibatalkan',
                description: 'Penghapusan data dibatalkan',
            });
            return;
        }

        setLoading(true);
        const collections = ['products', 'categories', 'transactions', 'staff'];

        try {
            for (const collectionName of collections) {
                setProgress(`Menghapus ${collectionName}...`);
                const querySnapshot = await getDocs(collection(db, collectionName));

                let count = 0;
                for (const doc of querySnapshot.docs) {
                    await deleteDoc(doc.ref);
                    count++;
                    setProgress(`Menghapus ${collectionName}... (${count}/${querySnapshot.size})`);
                }

                toast({
                    title: `${collectionName} dihapus`,
                    description: `${count} dokumen berhasil dihapus`,
                });
            }

            toast({
                title: 'Berhasil!',
                description: 'Semua data berhasil dihapus',
            });

            setProgress('Selesai! Refresh halaman...');
            setTimeout(() => {
                window.location.href = '/dashboard';
            }, 2000);
        } catch (error) {
            console.error('Error clearing data:', error);
            toast({
                title: 'Error',
                description: 'Gagal menghapus data: ' + error,
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">🗑️ Clear All Data</h1>
                <p className="text-muted-foreground">
                    Hapus semua data dari database
                </p>
            </div>

            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Peringatan!</AlertTitle>
                <AlertDescription>
                    Aksi ini akan menghapus SEMUA data dari database dan TIDAK DAPAT dibatalkan.
                    Pastikan Anda sudah backup data jika diperlukan.
                </AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle>Data yang Akan Dihapus</CardTitle>
                    <CardDescription>
                        Semua collections berikut akan dihapus secara permanen
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                            <Trash2 className="h-4 w-4 text-destructive" />
                            <span className="font-medium">Products Collection</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                            <Trash2 className="h-4 w-4 text-destructive" />
                            <span className="font-medium">Categories Collection</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                            <Trash2 className="h-4 w-4 text-destructive" />
                            <span className="font-medium">Transactions Collection</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                            <Trash2 className="h-4 w-4 text-destructive" />
                            <span className="font-medium">Staff Collection</span>
                        </div>
                    </div>

                    {loading && (
                        <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                {progress}
                            </p>
                            <div className="mt-2 w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={clearAllData}
                        disabled={loading}
                        variant="destructive"
                        className="w-full"
                        size="lg"
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        {loading ? 'Menghapus Data...' : 'Hapus Semua Data'}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                        Anda akan diminta konfirmasi 2x sebelum data dihapus
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
