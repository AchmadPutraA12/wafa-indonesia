import AdminLayout from '@/layouts/admin-layout';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Users,
    UserPlus,
    Activity,
    ArrowUpRight,
    TrendingUp
} from 'lucide-react';

interface Stats {
    total_leads: number;
    recent_leads: number;
    total_logs: number;
}

export default function Dashboard({ stats }: { stats: Stats }) {
    const statCards = [
        {
            title: 'Total Leads',
            value: stats.total_leads,
            icon: Users,
            color: 'bg-primary/10 text-primary',
            desc: 'Total pendaftaran lembaga'
        },
        {
            title: 'Leads Baru (7 Hari)',
            value: stats.recent_leads,
            icon: UserPlus,
            color: 'bg-green-100 text-green-600',
            desc: 'Peningkatan pendaftaran'
        },
        {
            title: 'Total Aktivitas',
            value: stats.total_logs,
            icon: Activity,
            color: 'bg-blue-100 text-blue-600',
            desc: 'Log aktivitas admin'
        },
    ];

    return (
        <AdminLayout>
            <Head title="Dashboard" />

            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-[#2a3547]">Dashboard Overview</h1>
                    <p className="text-gray-400 text-sm">Selamat datang kembali, berikut ringkasan data hari ini.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {statCards.map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden group">
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start">
                                    <div className={`p-3 rounded-2xl ${stat.color} transition-transform group-hover:scale-110`}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                    <span className="flex items-center text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-full">
                                        <TrendingUp className="w-3 h-3 mr-1" /> +12%
                                    </span>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-3xl font-extrabold text-[#2a3547]">{stat.value}</h3>
                                    <p className="text-sm font-semibold text-gray-500 mt-1">{stat.title}</p>
                                    <p className="text-xs text-gray-400 mt-2">{stat.desc}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    <Card className="border-none shadow-sm bg-white">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold text-[#2a3547]">Informasi Sistem</CardTitle>
                            <CardDescription>Status server dan aplikasi saat ini.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-bold text-[#2a3547]">Server Status</span>
                                </div>
                                <span className="text-xs text-gray-400">Normal</span>
                            </div>
                            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span className="text-sm font-bold text-[#2a3547]">Version Control</span>
                                </div>
                                <span className="text-xs text-gray-400">v1.2.4-stable</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm bg-primary text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <ArrowUpRight className="w-32 h-32" />
                        </div>
                        <CardHeader>
                            <CardTitle className="text-lg font-bold">Butuh Bantuan?</CardTitle>
                            <CardDescription className="text-white/70">Hubungi IT Support jika ada kendala.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <p className="text-sm leading-relaxed mb-6 opacity-80">
                                Jika Anda mengalami kesulitan dalam mengelola data leads atau mengakses log, silakan hubungi tim teknis kami di support@wafa.id.
                            </p>
                            <button className="px-6 py-2 bg-white text-primary rounded-full text-sm font-bold shadow-lg hover:bg-gray-100 transition-colors">
                                Support Center
                            </button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
