import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { User, Mail, Shield, Eye, EyeOff, Camera } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function ProfilePage() {
  const [name, setName] = useState('Admin User');
  const [email, setEmail] = useState('admin@fortsolve.com');
  const [role, setRole] = useState('Admin');

  // Change password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSaveProfile = () => {
    toast.success('Profil berhasil diperbarui');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Semua field harus diisi');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Password baru tidak cocok');
      return;
    }

    if (newPassword.length < 8) {
      toast.error('Password minimal 8 karakter');
      return;
    }

    // Simulate API call
    toast.success('Password berhasil diubah');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleUploadPhoto = () => {
    toast.info('Fitur upload foto akan segera tersedia');
  };

  return (
    <div className="space-y-6 max-w-[800px] mx-auto">
      {/* Header */}
      <div>
        <h1>Profil</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Kelola informasi pribadi dan keamanan akun Anda
        </p>
      </div>

      {/* Profile Summary Card */}
      <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="grad-primary text-white text-2xl">
                AD
              </AvatarFallback>
            </Avatar>
            <button
              onClick={handleUploadPhoto}
              className="absolute bottom-0 right-0 w-8 h-8 bg-[rgb(var(--color-surface))] border-2 border-[rgb(var(--color-border))] rounded-full flex items-center justify-center hover:bg-[rgb(var(--color-bg))] transition-colors"
              aria-label="Upload photo"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h2>{name}</h2>
            <div className="mt-2 space-y-1">
              <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                <Mail className="w-4 h-4" />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                <Shield className="w-4 h-4" />
                <span>Role: {role}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profile">Edit Profil</TabsTrigger>
          <TabsTrigger value="password">Ganti Password</TabsTrigger>
        </TabsList>

        {/* Edit Profile Tab */}
        <TabsContent value="profile">
          <Card className="border-[rgb(var(--color-border))] shadow-l1">
            <div className="p-6 border-b border-[rgb(var(--color-border))]">
              <h3>Informasi Profil</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Perbarui informasi pribadi Anda
              </p>
            </div>

            <div className="p-6 space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              {/* Email (Read-only) */}
              <div className="space-y-2">
                <Label htmlFor="email">Email / Username</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  readOnly
                  disabled
                  className="bg-[rgb(var(--color-bg))] cursor-not-allowed"
                />
                <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                  Email tidak dapat diubah. Hubungi admin untuk perubahan email.
                </p>
              </div>

              <Separator />

              {/* Display Preferences */}
              <div className="space-y-2">
                <Label>Preferensi Tampilan</Label>
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                  Atur preferensi tampilan di halaman <a href="#" className="text-[rgb(var(--color-secondary))] hover:underline">Pengaturan</a>
                </p>
              </div>

              <Separator />

              {/* Save Button */}
              <div className="flex justify-end">
                <Button
                  onClick={handleSaveProfile}
                  className="grad-primary hover:opacity-90 transition-opacity"
                >
                  Simpan Perubahan
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Change Password Tab */}
        <TabsContent value="password">
          <Card className="border-[rgb(var(--color-border))] shadow-l1">
            <div className="p-6 border-b border-[rgb(var(--color-border))]">
              <h3>Ganti Password</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Pastikan password Anda kuat dan aman
              </p>
            </div>

            <form onSubmit={handleChangePassword} className="p-6 space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <Label htmlFor="current-password">Password Saat Ini</Label>
                <div className="relative">
                  <Input
                    id="current-password"
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Masukkan password saat ini"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                    aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Separator />

              {/* New Password */}
              <div className="space-y-2">
                <Label htmlFor="new-password">Password Baru</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Masukkan password baru"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Konfirmasi Password Baru</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Konfirmasi password baru"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                  <strong>Persyaratan Password:</strong>
                </p>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1 list-disc list-inside">
                  <li>Minimal 8 karakter</li>
                  <li>Kombinasi huruf besar dan kecil</li>
                  <li>Minimal 1 angka</li>
                  <li>Minimal 1 karakter khusus (!@#$%^&*)</li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="grad-primary hover:opacity-90 transition-opacity"
                >
                  Ubah Password
                </Button>
              </div>
            </form>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Security Note */}
      <Card className="p-4 border-[rgb(var(--color-border))] bg-yellow-50 dark:bg-yellow-950/20">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              <strong>Keamanan Akun:</strong> Jangan bagikan password Anda kepada siapa pun. 
              FortSolve tidak akan pernah meminta password Anda melalui email atau telepon.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
