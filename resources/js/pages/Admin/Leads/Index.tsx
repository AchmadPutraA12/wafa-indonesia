import AdminLayout from '../../../layouts/admin-layout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '../../../components/ui/table';
import { Card, CardContent, CardHeader } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import {
    Search,
    MoreHorizontal,
    Edit2,
    Trash2,
    Download
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '../../../components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../../../components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "../../../components/ui/alert-dialog";
import { Label } from '../../../components/ui/label';
import InputError from '../../../components/input-error';
import admin from '../../../routes/admin';
import { toast } from 'react-toastify';

interface Lead {
    id: number;
    name: string;
    wa_number: string;
    email: string;
    institution: string;
    created_at: string;
}

export default function Index({ leads }: { leads: Lead[] }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

    const { data, setData, put, processing, errors, reset } = useForm({
        name: '',
        wa_number: '',
        email: '',
        institution: '',
    });

    const filteredLeads = leads.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.institution.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (lead: Lead) => {
        setSelectedLead(lead);
        setData({
            name: lead.name,
            wa_number: lead.wa_number,
            email: lead.email,
            institution: lead.institution,
        });
        setIsEditDialogOpen(true);
    };

    const submitEdit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedLead) return;

        const updateRoute = admin.leads.update(selectedLead.id);

        put(updateRoute.url, {
            onSuccess: () => {
                setIsEditDialogOpen(false);
                toast.success('Data lead berhasil diperbarui!');
                reset();
            },
            onError: () => {
                toast.error('Gagal memperbarui data. Silakan periksa kembali input Anda.');
            }
        });
    };

    const confirmDelete = (lead: Lead) => {
        setSelectedLead(lead);
        setIsDeleteDialogOpen(true);
    };

    const handleDelete = () => {
        if (!selectedLead) return;

        const destroyRoute = admin.leads.destroy(selectedLead.id);

        router.delete(destroyRoute.url, {
            onSuccess: () => {
                setIsDeleteDialogOpen(false);
                toast.success('Lead berhasil dihapus!');
            },
            onError: () => {
                toast.error('Gagal menghapus data.');
            }
        });
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Leads" />

            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-[#2a3547]">Leads Pendaftaran</h1>
                        <p className="text-gray-400 text-sm">Kelola data pendaftaran lembaga baru.</p>
                    </div>
                    <div className="flex space-x-2">
                        <Button variant="outline" className="border-gray-200 text-gray-600">
                            <Download className="w-4 h-4 mr-2" /> Export
                        </Button>
                    </div>
                </div>

                <Card className="border-none shadow-sm bg-white overflow-hidden">
                    <CardHeader className="pb-4">
                        <div className="flex items-center bg-gray-50/80 border border-gray-100 rounded-xl px-4 py-2.5 w-full max-w-md focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/5 transition-all group">
                            <Search className="w-4 h-4 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Cari nama, email, atau lembaga..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-transparent border-none text-sm focus:ring-0 ml-2 w-full text-gray-700 placeholder:text-gray-400 outline-none"
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader className="bg-gray-50/50">
                                    <TableRow>
                                        <TableHead className="font-bold text-[#2a3547] w-[60px]">No</TableHead>
                                        <TableHead className="font-bold text-[#2a3547]">Nama Lengkap</TableHead>
                                        <TableHead className="font-bold text-[#2a3547]">Email</TableHead>
                                        <TableHead className="font-bold text-[#2a3547]">WhatsApp</TableHead>
                                        <TableHead className="font-bold text-[#2a3547]">Lembaga</TableHead>
                                        <TableHead className="font-bold text-[#2a3547]">Tanggal</TableHead>
                                        <TableHead className="text-right font-bold text-[#2a3547]">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredLeads.length > 0 ? (
                                        filteredLeads.map((lead, index) => (
                                            <TableRow key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                                                <TableCell className="font-medium text-gray-400">{index + 1}</TableCell>
                                                <TableCell className="font-bold text-[#2a3547]">{lead.name}</TableCell>
                                                <TableCell className="text-gray-600">{lead.email}</TableCell>
                                                <TableCell className="text-gray-600 font-mono text-sm">{lead.wa_number}</TableCell>
                                                <TableCell>
                                                    <span className="px-3 py-1 bg-primary/5 text-primary text-xs font-bold rounded-full">
                                                        {lead.institution}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-gray-400 text-xs">
                                                    {new Date(lead.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
                                                                <MoreHorizontal className="w-4 h-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="w-32">
                                                            <DropdownMenuItem onClick={() => handleEdit(lead)} className="cursor-pointer">
                                                                <Edit2 className="w-3 h-3 mr-2" /> Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem onClick={() => confirmDelete(lead)} className="cursor-pointer text-red-500 focus:text-red-500">
                                                                <Trash2 className="w-3 h-3 mr-2" /> Hapus
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-12 text-gray-400">
                                                Tidak ada data ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Edit Dialog */}
            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Edit Data Lead</DialogTitle>
                        <DialogDescription>
                            Perbarui informasi pendaftaran di bawah ini.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={submitEdit} className="space-y-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="edit-name">Nama Lengkap</Label>
                            <Input
                                id="edit-name"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edit-wa">WhatsApp</Label>
                            <Input
                                id="edit-wa"
                                value={data.wa_number}
                                onChange={e => setData('wa_number', e.target.value)}
                            />
                            <InputError message={errors.wa_number} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edit-email">Email</Label>
                            <Input
                                id="edit-email"
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edit-institution">Lembaga</Label>
                            <Input
                                id="edit-institution"
                                value={data.institution}
                                onChange={e => setData('institution', e.target.value)}
                            />
                            <InputError message={errors.institution} />
                        </div>
                        <DialogFooter className="pt-4">
                            <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Batal</Button>
                            <Button type="submit" disabled={processing}>Simpan Perubahan</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Hapus Data Lead?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Tindakan ini tidak dapat dibatalkan. Ini akan menghapus data lead secara permanen dari server kami.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white">
                            Hapus Sekarang
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AdminLayout>
    );
}
