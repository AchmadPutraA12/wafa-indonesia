import { useForm } from '@inertiajs/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import InputError from './input-error';

export default function LeadForm() {
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        name: '',
        wa_number: '',
        email: '',
        institution: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/leads', {
            onSuccess: () => reset(),
        });
    };

    return (
        <Card className="w-full max-w-md border-none shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-primary">Daftar Sekarang</CardTitle>
                <CardDescription>
                    Isi formulir di bawah ini untuk bergabung dengan Wafa Indonesia.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {wasSuccessful && (
                    <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md text-sm font-medium">
                        Pendaftaran Anda telah berhasil dikirim!
                    </div>
                )}
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Masukkan nama lengkap"
                            required
                        />
                        <InputError message={errors.name} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="wa_number">Nomor WhatsApp</Label>
                        <Input
                            id="wa_number"
                            value={data.wa_number}
                            onChange={(e) => setData('wa_number', e.target.value)}
                            placeholder="Contoh: 08123456789"
                            required
                        />
                        <InputError message={errors.wa_number} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="email@contoh.com"
                            required
                        />
                        <InputError message={errors.email} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="institution">Nama Lembaga</Label>
                        <Input
                            id="institution"
                            value={data.institution}
                            onChange={(e) => setData('institution', e.target.value)}
                            placeholder="Masukkan nama lembaga"
                            required
                        />
                        <InputError message={errors.institution} />
                    </div>
                    <Button type="submit" className="w-full h-11 text-base font-semibold" disabled={processing}>
                        {processing ? 'Mengirim...' : 'Daftar Sekarang'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
