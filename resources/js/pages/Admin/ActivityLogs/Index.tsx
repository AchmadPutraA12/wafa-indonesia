import AdminLayout from '../../../layouts/admin-layout';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../../../components/ui/table';
import { Avatar, AvatarFallback } from '../../../components/ui/avatar';

interface Log {
    id: number;
    user: {
        name: string;
    };
    action: string;
    description: string;
    ip_address: string;
    created_at: string;
}

export default function Index({ logs }: { logs: Log[] }) {
    return (
        <AdminLayout>
            <Head title="Activity Log" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#2a3547]">Activity Log</h1>
                    <p className="text-gray-400 text-sm">Catatan riwayat aktivitas sistem admin.</p>
                </div>

                <Card className="border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg text-[#2a3547]">Riwayat Terbaru</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader className="bg-gray-50/50">
                                <TableRow>
                                    <TableHead className="font-bold text-[#2a3547]">Admin</TableHead>
                                    <TableHead className="font-bold text-[#2a3547]">Aksi</TableHead>
                                    <TableHead className="font-bold text-[#2a3547]">Deskripsi</TableHead>
                                    <TableHead className="font-bold text-[#2a3547]">IP Address</TableHead>
                                    <TableHead className="font-bold text-[#2a3547]">Waktu</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {logs.length > 0 ? (
                                    logs.map((log) => (
                                        <TableRow key={log.id} className="hover:bg-gray-50/50 transition-colors">
                                            <TableCell>
                                                <div className="flex items-center space-x-3">
                                                    <Avatar className="w-8 h-8">
                                                        <AvatarFallback className="bg-primary/5 text-primary text-[10px] font-bold">
                                                            {log.user?.name.charAt(0) || 'S'}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <span className="text-sm font-bold text-[#2a3547]">
                                                        {log.user?.name || 'System'}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase
                                                    ${log.action.includes('Delete') ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}
                                                `}>
                                                    {log.action}
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-sm text-gray-600 max-w-md">
                                                {log.description}
                                            </TableCell>
                                            <TableCell className="text-xs text-gray-400 font-mono">
                                                {log.ip_address}
                                            </TableCell>
                                            <TableCell className="text-xs text-gray-400 whitespace-nowrap">
                                                {new Date(log.created_at).toLocaleString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-12 text-gray-400">
                                            Belum ada aktivitas tercatat.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
