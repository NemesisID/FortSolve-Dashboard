import { ReactNode, useState } from 'react';
import { LayoutDashboard, Receipt, FileText, Settings, Search, Download, ChevronDown, User, LogOut, KeyRound, Menu, X, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './ThemeToggle';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from './ui/sheet';
import { toast } from 'sonner@2.0.3';

export type Page = 'overview' | 'transaksi' | 'report' | 'pengaturan' | 'profile';

interface DashboardLayoutProps {
  children: ReactNode;
  currentPage: Page;
  onPageChange: (page: Page) => void;
  onLogout: () => void;
}

const navigation = [
  { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
  { id: 'transaksi' as const, label: 'Transaksi', icon: Receipt },
  { id: 'report' as const, label: 'Report', icon: FileText },
  { id: 'pengaturan' as const, label: 'Pengaturan', icon: Settings },
];

export function DashboardLayout({ children, currentPage, onPageChange, onLogout }: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleExport = () => {
    toast.success('Ekspor data dimulai...');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      toast.info(`Mencari: ${searchQuery}`);
    }
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--color-bg))]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-[rgb(var(--color-surface))] border-r border-[rgb(var(--color-border))] overflow-y-auto shadow-l1">
          {/* Logo */}
          <div className="flex items-center gap-3 h-16 px-6 border-b border-[rgb(var(--color-border))]">
            <div className="w-10 h-10 bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] rounded-xl flex items-center justify-center shadow-md">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-semibold">FortSolve</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-[var(--radius-button)] transition-all duration-[var(--transition-normal)] ${
                    isActive
                      ? 'grad-primary text-white shadow-md'
                      : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-bg))] hover:text-[rgb(var(--color-text-primary))]'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[rgb(var(--color-surface))] border-b border-[rgb(var(--color-border))] shadow-sm overflow-visible">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6 gap-4 overflow-visible">
            {/* Mobile Menu & Logo */}
            <div className="flex items-center gap-3">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                  <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center gap-3 h-16 px-6 border-b border-[rgb(var(--color-border))]">
                      <div className="w-10 h-10 bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] rounded-xl flex items-center justify-center shadow-md">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                          <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span className="font-semibold">FortSolve</span>
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-2">
                      {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              onPageChange(item.id);
                              setMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-[var(--radius-button)] transition-all duration-[var(--transition-normal)] ${
                              isActive
                                ? 'grad-primary text-white shadow-md'
                                : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-bg))] hover:text-[rgb(var(--color-text-primary))]'
                            }`}
                          >
                            <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ''}`} />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>

              <div className="lg:hidden flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] rounded-lg flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                  </svg>
                </div>
                <span className="font-semibold">FortSolve</span>
              </div>
            </div>

            {/* Search Bar (Desktop) */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[rgb(var(--color-text-secondary))]" />
                <Input
                  type="search"
                  placeholder="Cari transaksi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-10"
                />
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Export Button (Desktop) */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                className="hidden md:flex items-center gap-2 hover:scale-[0.98] transition-transform duration-[var(--transition-fast)]"
              >
                <Download className="h-4 w-4" />
                <span>Export</span>
              </Button>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[rgb(var(--color-bg))] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--color-primary))] focus-visible:ring-offset-2"
                    aria-label="User menu"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="grad-primary text-white text-sm">
                        AD
                      </AvatarFallback>
                    </Avatar>
                    <ChevronDown className="h-4 w-4 hidden lg:block text-[rgb(var(--color-text-secondary))]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-56 bg-[rgb(var(--color-surface))] border-[rgb(var(--color-border))]" 
                  sideOffset={8}
                >
                  <DropdownMenuLabel className="text-[rgb(var(--color-text-primary))]">
                    <div className="flex flex-col space-y-1">
                      <p className="font-medium">Admin User</p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))] font-normal">
                        admin@fortsolve.com
                      </p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))] font-normal">
                        Role: Admin
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-[rgb(var(--color-border))]" />
                  <DropdownMenuItem 
                    onClick={() => onPageChange('profile')} 
                    className="cursor-pointer text-[rgb(var(--color-text-primary))]"
                  >
                    <User className="mr-2 h-4 w-4" />
                    <span>Lihat Profil</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => onPageChange('profile')} 
                    className="cursor-pointer text-[rgb(var(--color-text-primary))]"
                  >
                    <KeyRound className="mr-2 h-4 w-4" />
                    <span>Ganti Password</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-[rgb(var(--color-border))]" />
                  <DropdownMenuItem 
                    onClick={onLogout} 
                    className="cursor-pointer text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 pb-20 lg:pb-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-[rgb(var(--color-surface))] border-t border-[rgb(var(--color-border))] shadow-l2 z-40">
        <div className="flex items-center justify-around h-16 px-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-all duration-[var(--transition-normal)] ${
                  isActive
                    ? 'text-[rgb(var(--color-primary))]'
                    : 'text-[rgb(var(--color-text-secondary))]'
                }`}
                style={{ minWidth: '44px', minHeight: '44px' }}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform duration-[var(--transition-fast)]`} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
