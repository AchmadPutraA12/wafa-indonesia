import { Form, Head } from '@inertiajs/react';
import InputError from '../../components/input-error';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Spinner } from '../../components/ui/spinner';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { store } from '../../routes/login';

export default function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8fafb] p-6">
            <Head title="Admin Login" />

            <div className="absolute top-0 left-0 p-8">
                <div className="flex items-center">
                    <span className="text-2xl font-bold text-primary">Wafa</span>
                    <span className="text-2xl font-light text-gray-400 ml-1">Indonesia</span>
                </div>
            </div>

            <Card className="w-full max-w-md shadow-2xl border-none bg-white">
                <CardHeader className="space-y-2 text-center pb-8 border-b border-gray-50">
                    <CardTitle className="text-3xl font-extrabold text-[#2a3547]">Log In</CardTitle>
                    <CardDescription className="text-gray-400 pt-1">
                        Selamat datang kembali, Admin!
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-8">
                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="space-y-6"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="font-semibold text-gray-700">Email Utama</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            autoComplete="email"
                                            placeholder="admin@wafa.id"
                                            className="h-12 border-gray-200 focus:ring-primary/20 focus:border-primary"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password" title="Password aslinya adalah password123 jika di seeder" className="font-semibold text-gray-700">Kata Sandi</Label>
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            autoComplete="current-password"
                                            placeholder="Masukkan kata sandi"
                                            className="h-12 border-gray-200 focus:ring-primary/20 focus:border-primary"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="remember"
                                                name="remember"
                                                className="border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                            />
                                            <Label htmlFor="remember" className="text-sm font-medium text-gray-600 cursor-pointer">Ingat Sesi Ini</Label>
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                                    disabled={processing}
                                >
                                    {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                                    Masuk Ke Dashboard
                                </Button>
                            </>
                        )}
                    </Form>
                </CardContent>
            </Card>

            <div className="fixed bottom-0 w-full p-8 text-center text-sm text-gray-400">
                Lupa kata sandi? Silakan hubungi tim developer.
            </div>
        </div>
    );
}
