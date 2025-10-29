import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Separator } from '../ui/separator';
import { RefreshCw, CheckCircle2, Users, Database, Shield, Archive } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type Theme = 'light' | 'dark' | 'system';
type Density = 'compact' | 'comfortable';
type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';

export function PengaturanPage() {
  const [theme, setTheme] = useState<Theme>('system');
  const [density, setDensity] = useState<Density>('comfortable');
  const [dateFormat, setDateFormat] = useState<DateFormat>('DD/MM/YYYY');
  const [lastSync, setLastSync] = useState<Date>(new Date());
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    toast.info('Memulai sinkronisasi...');
    
    setTimeout(() => {
      setIsSyncing(false);
      setLastSync(new Date());
      toast.success('Sinkronisasi berhasil!');
    }, 2000);
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    
    if (newTheme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', prefersDark);
      toast.success('Tema mengikuti sistem');
    } else {
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
      toast.success(`Tema ${newTheme === 'dark' ? 'gelap' : 'terang'} diaktifkan`);
    }
  };

  const formatLastSync = () => {
    const now = new Date();
    const diff = now.getTime() - lastSync.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Baru saja';
    if (minutes < 60) return `${minutes} menit yang lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam yang lalu`;
    const days = Math.floor(hours / 24);
    return `${days} hari yang lalu`;
  };

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div>
        <h1>Pengaturan</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Kelola preferensi dan konfigurasi aplikasi
        </p>
      </div>

      {/* Display Preferences */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <h3>Preferensi Tampilan</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
            Sesuaikan tampilan aplikasi sesuai kebutuhan Anda
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Theme */}
          <div className="space-y-3">
            <Label>Tema</Label>
            <RadioGroup value={theme} onValueChange={(v) => handleThemeChange(v as Theme)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light" className="cursor-pointer">Terang</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark" className="cursor-pointer">Gelap</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="system" id="system" />
                <Label htmlFor="system" className="cursor-pointer">Ikuti Sistem</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Table Density */}
          <div className="space-y-3">
            <Label>Kepadatan Tabel</Label>
            <RadioGroup value={density} onValueChange={(v) => {
              setDensity(v as Density);
              toast.success(`Kepadatan tabel: ${v === 'compact' ? 'Compact' : 'Comfortable'}`);
            }}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="compact" id="compact" />
                <Label htmlFor="compact" className="cursor-pointer">
                  Compact (Lebih banyak data terlihat)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="comfortable" id="comfortable" />
                <Label htmlFor="comfortable" className="cursor-pointer">
                  Comfortable (Lebih mudah dibaca)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Date Format */}
          <div className="space-y-2">
            <Label htmlFor="date-format">Format Tanggal</Label>
            <Select value={dateFormat} onValueChange={(v) => {
              setDateFormat(v as DateFormat);
              toast.success(`Format tanggal diubah ke ${v}`);
            }}>
              <SelectTrigger id="date-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DD/MM/YYYY">DD/MM/YYYY (23/10/2025)</SelectItem>
                <SelectItem value="MM/DD/YYYY">MM/DD/YYYY (10/23/2025)</SelectItem>
                <SelectItem value="YYYY-MM-DD">YYYY-MM-DD (2025-10-23)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Currency (Locked) */}
          <div className="space-y-2">
            <Label htmlFor="currency">Mata Uang</Label>
            <div className="flex items-center gap-2">
              <Select value="IDR" disabled>
                <SelectTrigger id="currency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IDR">IDR (Rupiah)</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant="outline">Terkunci</Badge>
            </div>
            <p className="text-xs text-[rgb(var(--color-text-secondary))]">
              Mata uang tidak dapat diubah
            </p>
          </div>
        </div>
      </Card>

      {/* Data Connection */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <div className="flex items-start justify-between">
            <div>
              <h3>Koneksi Data</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Sinkronisasi dengan Google Sheets via n8n
              </p>
            </div>
            <Badge variant="default" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Aktif
            </Badge>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 bg-[rgb(var(--color-bg))] rounded-lg border border-[rgb(var(--color-border))]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Database className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm">Status Sinkronisasi</p>
                <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                  Terakhir: {formatLastSync()}
                </p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleSync}
              disabled={isSyncing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync Now'}
            </Button>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Data diambil secara otomatis dari Google Sheets melalui n8n. 
              Perubahan pada sheet akan tersinkron dalam beberapa menit.
            </p>
          </div>
        </div>
      </Card>

      {/* Security & User Management */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-[rgb(var(--color-text-secondary))] mt-0.5" />
            <div>
              <h3>Keamanan & Pengguna</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Kelola akses dan keamanan aplikasi
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-4 bg-[rgb(var(--color-bg))] rounded-lg border border-[rgb(var(--color-border))]">
            <p className="text-sm mb-3 text-[rgb(var(--color-text-secondary))]">
              Akun dibuat oleh admin. Tidak tersedia pendaftaran mandiri.
            </p>
            <Button 
              variant="outline" 
              className="w-full sm:w-auto"
              onClick={() => toast.info('Fitur kelola pengguna hanya untuk Admin')}
            >
              <Users className="w-4 h-4 mr-2" />
              Kelola Pengguna
            </Button>
          </div>

          <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-start gap-2">
              <Archive className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  <strong>Privasi:</strong> Kami tidak menyimpan identitas pelanggan. 
                  Semua data transaksi bersifat anonim dan hanya untuk keperluan laporan internal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Export & Retention */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <div className="flex items-start gap-3">
            <Archive className="w-5 h-5 text-[rgb(var(--color-text-secondary))] mt-0.5" />
            <div>
              <h3>Ekspor & Retensi</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Pengaturan penyimpanan dan ekspor data
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-4 bg-[rgb(var(--color-bg))] rounded-lg border border-[rgb(var(--color-border))]">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm">Retensi Data Arsip</p>
                <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                  Data transaksi disimpan selama 12 bulan
                </p>
              </div>
              <Badge variant="outline">12 Bulan</Badge>
            </div>
          </div>

          <p className="text-xs text-[rgb(var(--color-text-secondary))] px-4">
            Data yang lebih lama dari 12 bulan akan diarsipkan secara otomatis. 
            Anda dapat mengekspor data ke CSV atau PDF kapan saja dari halaman Transaksi atau Report.
          </p>
        </div>
      </Card>
    </div>
  );
}
