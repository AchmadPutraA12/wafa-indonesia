import { Link, usePage } from '@inertiajs/react';
import { dashboard, logout } from '../routes';
import admin from '../routes/admin';
import {
    LayoutDashboard,
    Users,
    History,
    LogOut,
    Menu,
    Search,
    Bell,
    ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const navItems = [
        { label: 'Dashboard', icon: LayoutDashboard, href: dashboard().url },
        { label: 'Leads Pendaftaran', icon: Users, href: admin.leads.index().url },
        { label: 'Activity Log', icon: History, href: admin.activityLogs.index().url },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafb] flex relative">
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />

            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <aside className={`
                fixed lg:static inset-y-0 left-0 z-40
                ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:translate-x-0 lg:w-20'} 
                transition-all duration-300 bg-white border-r border-gray-100 flex flex-col
            `}>
                <div className="p-6 h-16 flex items-center justify-center border-b border-gray-50 overflow-hidden hidden lg:flex">
                    <span className="text-xl font-bold text-primary">Wafa</span>
                    {isSidebarOpen && <span className="text-xl font-light text-gray-400 ml-1">Admin</span>}
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto mt-16 lg:mt-0">
                    {navItems.map((item) => {
                        const isActive = window.location.pathname === item.href;
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`
                                    flex items-center p-3 rounded-xl transition-colors
                                    ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}
                                `}
                            >
                                <item.icon className="w-5 h-5" />
                                {isSidebarOpen && <span className="ml-3 font-semibold text-sm">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-50">
                    <Link
                        href={logout().url}
                        method="post"
                        as="button"
                        className="w-full flex items-center p-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        {isSidebarOpen && <span className="ml-3 font-semibold text-sm">Logout</span>}
                    </Link>
                </div>
            </aside>

            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="text-gray-500 lg:hidden"
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        <div className="flex items-center lg:hidden mr-2">
                            <span className="text-xl font-bold text-primary">Wafa</span>
                            <span className="text-xl font-light text-gray-400 ml-1">Admin</span>
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="text-gray-500 hidden lg:flex"
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        <div className="hidden md:flex ml-4 items-center bg-gray-50 border border-gray-100 rounded-full px-4 py-1.5 w-64">
                            <Search className="w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Cari sesuatu..."
                                className="bg-transparent border-none text-xs focus:ring-0 ml-2 w-full text-gray-600 outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon" className="relative text-gray-500">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center space-x-3 hover:bg-gray-50 p-1 rounded-full transition-colors">
                                    <Avatar className="w-8 h-8">
                                        <AvatarImage src="" />
                                        <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                                            {auth.user.name.charAt(0)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="hidden sm:block text-left">
                                        <p className="text-xs font-bold text-[#2a3547]">{auth.user.name}</p>
                                        <p className="text-[10px] text-gray-400">Administrator</p>
                                    </div>
                                    <ChevronDown className="w-3 h-3 text-gray-400" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Profil</DropdownMenuItem>
                                <DropdownMenuItem>Pengaturan</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-500">
                                    <Link href={logout().url} method="post" as="button" className="w-full text-left">Logout</Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <main className="flex-1 p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
