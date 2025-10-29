import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface LoginScreenProps {
  onLogin: () => void;
}

type LoginView = 'login' | 'forgot' | 'reset-success';

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [view, setView] = useState<LoginView>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Email dan password harus diisi');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Login berhasil!');
      onLogin();
    }, 1000);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Email harus diisi');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Tautan reset password telah dikirim ke email Anda');
      setView('reset-success');
    }, 1000);
  };

  if (view === 'reset-success') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0 grad-primary opacity-95" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        
        <Card className="w-full max-w-md p-8 relative z-10 shadow-l2 border-white/20 backdrop-blur-sm">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
              <Mail className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h1>Email Terkirim</h1>
            <p className="text-[rgb(var(--color-text-secondary))]">
              Kami telah mengirimkan tautan reset password ke email Anda. Silakan cek inbox atau folder spam.
            </p>
            <Button
              onClick={() => setView('login')}
              className="w-full grad-primary hover:opacity-90 transition-opacity duration-[var(--transition-normal)]"
            >
              Kembali ke Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (view === 'forgot') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0 grad-primary opacity-95" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        
        <Card className="w-full max-w-md p-8 relative z-10 shadow-l2 border-white/20 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h1>Lupa Password?</h1>
              <p className="text-[rgb(var(--color-text-secondary))]">
                Masukkan email Anda dan kami akan mengirimkan tautan untuk reset password
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="forgot-email">Email / Username</Label>
                <Input
                  id="forgot-email"
                  type="text"
                  placeholder="nama@perusahaan.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <Button
                type="submit"
                className="w-full grad-primary hover:opacity-90 transition-all duration-[var(--transition-normal)] hover:scale-[0.98] active:scale-95"
                disabled={isLoading}
              >
                {isLoading ? 'Mengirim...' : 'Kirim Tautan Reset'}
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setView('login')}
              >
                Kembali ke Login
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Hero Background with Gradient */}
      <div className="absolute inset-0 grad-primary opacity-95" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      
      {/* Login Card */}
      <Card className="w-full max-w-md p-8 relative z-10 shadow-l2 border-white/20 backdrop-blur-sm">
        <div className="space-y-6">
          {/* Logo & Title */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
              <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="rgb(27 94 32)" />
                <path d="M2 17L12 22L22 17" stroke="rgb(0 191 166)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="rgb(54 211 153)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className="display">FortSolve</h1>
            <p className="text-[rgb(var(--color-text-secondary))]">
              Dashboard Keuangan UMKM
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email / Username</Label>
              <Input
                id="email"
                type="text"
                placeholder="nama@perusahaan.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setView('forgot')}
                className="text-sm text-[rgb(var(--color-secondary))] hover:underline"
              >
                Lupa password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full grad-primary hover:opacity-90 transition-all duration-[var(--transition-normal)] hover:scale-[0.98] active:scale-95"
              disabled={isLoading}
            >
              {isLoading ? 'Masuk...' : 'Masuk'}
            </Button>
          </form>

          {/* Footer Info */}
          <div className="space-y-3 pt-4 border-t border-[rgb(var(--color-border))]">
            <p className="text-xs text-center text-[rgb(var(--color-text-secondary))]">
              Akun dibuat oleh admin. Tidak tersedia pendaftaran mandiri.
            </p>
            <Button
              variant="outline"
              className="w-full"
              type="button"
              onClick={() => toast.info('Fitur ini dalam pengembangan')}
            >
              Hubungi Admin
            </Button>
          </div>

          {/* Privacy Note */}
          <p className="text-xs text-center text-[rgb(var(--color-text-secondary))] italic">
            Kami tidak menyimpan identitas pelanggan.
          </p>
        </div>
      </Card>
    </div>
  );
}
