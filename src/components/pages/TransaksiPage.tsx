import { useState, useMemo } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { mockTransactions, formatRupiah, formatDate, Transaction, TransactionType } from '../../lib/mock-data';
import { Search, Filter, ArrowUpDown, MoreVertical, Eye, Copy, ExternalLink, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner@2.0.3';

type SortField = 'tanggal' | 'pihak' | 'total' | 'tanggalInput';
type SortDirection = 'asc' | 'desc';

const ITEMS_PER_PAGE = 50;

export function TransaksiPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('tanggal');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');

  // Filter and sort transactions
  const processedTransactions = useMemo(() => {
    let filtered = mockTransactions;

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(tx => tx.tipe === filterType);
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tx =>
        tx.id.toLowerCase().includes(query) ||
        tx.pihak.toLowerCase().includes(query) ||
        tx.deskripsi.toLowerCase().includes(query) ||
        tx.kategori.toLowerCase().includes(query)
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      
      switch (sortField) {
        case 'total':
          comparison = a.total - b.total;
          break;
        case 'tanggal':
          comparison = a.tanggal.localeCompare(b.tanggal);
          break;
        case 'pihak':
          comparison = a.pihak.localeCompare(b.pihak);
          break;
        case 'tanggalInput':
          comparison = `${a.tanggalInput} ${a.waktuInput}`.localeCompare(`${b.tanggalInput} ${b.waktuInput}`);
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [mockTransactions, searchQuery, sortField, sortDirection, filterType]);

  // Calculate totals for filtered data
  const totals = useMemo(() => {
    const pendapatan = processedTransactions
      .filter(tx => tx.tipe === 'Pendapatan')
      .reduce((sum, tx) => sum + tx.total, 0);
    
    const pengeluaran = processedTransactions
      .filter(tx => tx.tipe === 'Pengeluaran')
      .reduce((sum, tx) => sum + tx.total, 0);
    
    return { pendapatan, pengeluaran, laba: pendapatan - pengeluaran };
  }, [processedTransactions]);

  // Pagination
  const totalPages = Math.ceil(processedTransactions.length / ITEMS_PER_PAGE);
  const paginatedTransactions = processedTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getMetodeBayarVariant = (metode: string) => {
    switch (metode) {
      case 'Tunai': return 'secondary';
      case 'QRIS': return 'default';
      case 'Transfer': return 'outline';
      case 'E-wallet': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Transaksi</h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Catatan pendapatan & pengeluaran UMKM
          </p>
        </div>
        <Button className="grad-primary hover:opacity-90 transition-opacity" onClick={() => toast.info('Fitur tambah transaksi akan segera tersedia')}>
          <Plus className="w-4 h-4 mr-2" />
          Tambah Transaksi
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border-[rgb(var(--color-border))] shadow-l1 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-l-4 border-l-green-500">
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Pendapatan</p>
          <p className="text-2xl text-green-600 dark:text-green-400 mt-2 font-semibold">
            +{formatRupiah(totals.pendapatan)}
          </p>
        </Card>
        <Card className="p-5 border-[rgb(var(--color-border))] shadow-l1 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-l-4 border-l-orange-500">
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Pengeluaran</p>
          <p className="text-2xl text-orange-600 dark:text-orange-400 mt-2 font-semibold">
            -{formatRupiah(totals.pengeluaran)}
          </p>
        </Card>
        <Card className={`p-5 border-[rgb(var(--color-border))] shadow-l1 ${
          totals.laba >= 0 
            ? 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border-l-4 border-l-blue-500' 
            : 'bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20 border-l-4 border-l-red-500'
        }`}>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Laba Bersih</p>
          <p className={`text-2xl mt-2 font-semibold ${
            totals.laba >= 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-600 dark:text-red-400'
          }`}>
            {formatRupiah(totals.laba)}
          </p>
        </Card>
      </div>

      {/* Filters Bar */}
      <Card className="p-4 border-[rgb(var(--color-border))] shadow-l1">
        <div className="space-y-4">
          {/* Type Filter Tabs */}
          <Tabs value={filterType} onValueChange={(v) => {
            setFilterType(v as typeof filterType);
            setCurrentPage(1);
          }}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Semua</TabsTrigger>
              <TabsTrigger value="Pendapatan">Pendapatan</TabsTrigger>
              <TabsTrigger value="Pengeluaran">Pengeluaran</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[rgb(var(--color-text-secondary))]" />
              <Input
                type="search"
                placeholder="Cari ID, pihak, deskripsi, atau kategori..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10"
              />
            </div>

            {/* Export */}
            <Button variant="outline" onClick={() => toast.success('Export CSV dimulai...')}>
              Export CSV
            </Button>
          </div>

          {/* Results Count */}
          <div className="pt-3 border-t border-[rgb(var(--color-border))]">
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
              Menampilkan {paginatedTransactions.length} dari {processedTransactions.length} transaksi
            </p>
          </div>
        </div>
      </Card>

      {/* Mobile: Card List */}
      <div className="md:hidden space-y-3">
        {paginatedTransactions.map((tx) => (
          <Card 
            key={tx.id} 
            className={`p-4 border-[rgb(var(--color-border))] shadow-sm border-l-4 ${
              tx.tipe === 'Pendapatan' 
                ? 'border-l-green-500 bg-gradient-to-r from-green-50/50 to-transparent dark:from-green-950/10' 
                : 'border-l-orange-500 bg-gradient-to-r from-orange-50/50 to-transparent dark:from-orange-950/10'
            }`}
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] font-mono">{tx.id}</p>
                    <Badge 
                      variant={tx.tipe === 'Pendapatan' ? 'default' : 'secondary'}
                      className={tx.tipe === 'Pendapatan' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                      }
                    >
                      {tx.tipe}
                    </Badge>
                  </div>
                  <h3 className={`font-semibold ${
                    tx.tipe === 'Pendapatan' ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'
                  }`}>
                    {tx.tipe === 'Pendapatan' ? '+' : '-'}{formatRupiah(tx.total)}
                  </h3>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setSelectedTransaction(tx)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Lihat Detail
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => {
                      navigator.clipboard.writeText(tx.id);
                      toast.success('ID disalin');
                    }}>
                      <Copy className="mr-2 h-4 w-4" />
                      Salin ID
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info('Fitur dalam pengembangan')}>
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Edit di Sheets
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Info */}
              <div className="space-y-1">
                <p className="text-sm">{tx.deskripsi}</p>
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">{tx.pihak}</p>
                <Badge variant="outline" className="text-xs">
                  {tx.kategori}
                </Badge>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 text-xs text-[rgb(var(--color-text-secondary))]">
                <span>Tanggal: {formatDate(tx.tanggal)}</span>
                <Badge variant={getMetodeBayarVariant(tx.metodeBayar)} className="text-xs">
                  {tx.metodeBayar}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop: Table */}
      <Card className="hidden md:block border-[rgb(var(--color-border))] shadow-l1 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[rgb(var(--color-bg))] border-b border-[rgb(var(--color-border))] sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort('tanggal')}
                    className="flex items-center gap-1 text-xs text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                  >
                    ID / Tanggal
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">
                  Tipe
                </th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">
                  Kategori
                </th>
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort('pihak')}
                    className="flex items-center gap-1 text-xs text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors"
                  >
                    Pihak / Deskripsi
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleSort('total')}
                    className="flex items-center gap-1 text-xs text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors ml-auto"
                  >
                    Total
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">
                  Metode
                </th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgb(var(--color-border))]">
              {paginatedTransactions.map((tx, index) => (
                <tr 
                  key={tx.id} 
                  className={`${
                    index % 2 === 0 ? 'bg-[rgb(var(--color-surface))]' : 'bg-[rgb(var(--color-bg))]'
                  } hover:bg-[rgb(var(--color-border))]/30 transition-colors`}
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm">{tx.id}</p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                        {formatDate(tx.tanggal)}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={tx.tipe === 'Pendapatan' ? 'default' : 'secondary'}>
                      {tx.tipe}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="text-xs">
                      {tx.kategori}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm">{tx.pihak}</p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))] truncate max-w-xs">
                        {tx.deskripsi}
                      </p>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-sm text-right whitespace-nowrap ${
                    tx.tipe === 'Pendapatan' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {tx.tipe === 'Pendapatan' ? '+' : '-'}{formatRupiah(tx.total)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={getMetodeBayarVariant(tx.metodeBayar)}>
                      {tx.metodeBayar}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedTransaction(tx)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Lihat Detail
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => {
                          navigator.clipboard.writeText(tx.id);
                          toast.success('ID disalin');
                        }}>
                          <Copy className="mr-2 h-4 w-4" />
                          Salin ID
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info('Fitur dalam pengembangan')}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Edit di Sheets
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <Card className="p-4 border-[rgb(var(--color-border))] shadow-l1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
              Halaman {currentPage} dari {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Sebelumnya</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <span className="hidden sm:inline mr-1">Selanjutnya</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Detail Drawer */}
      <Sheet open={!!selectedTransaction} onOpenChange={(open) => !open && setSelectedTransaction(null)}>
        <SheetContent className="sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Detail Transaksi</SheetTitle>
          </SheetHeader>
          {selectedTransaction && (
            <div className="py-6 space-y-6">
              {/* ID Badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="text-sm px-3 py-1">
                  {selectedTransaction.id}
                </Badge>
                <Badge variant={selectedTransaction.tipe === 'Pendapatan' ? 'default' : 'secondary'}>
                  {selectedTransaction.tipe}
                </Badge>
                <Badge variant={getMetodeBayarVariant(selectedTransaction.metodeBayar)}>
                  {selectedTransaction.metodeBayar}
                </Badge>
              </div>

              {/* Total */}
              <div>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Total</p>
                <h2 className={selectedTransaction.tipe === 'Pendapatan' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                  {selectedTransaction.tipe === 'Pendapatan' ? '+' : '-'}{formatRupiah(selectedTransaction.total)}
                </h2>
              </div>

              {/* Details Grid */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Kategori</p>
                  <p>{selectedTransaction.kategori}</p>
                </div>

                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Deskripsi</p>
                  <p>{selectedTransaction.deskripsi}</p>
                </div>

                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Pihak</p>
                  <p>{selectedTransaction.pihak}</p>
                </div>

                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Items</p>
                  <p>{selectedTransaction.items}</p>
                </div>

                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Tanggal Transaksi</p>
                  <p>{formatDate(selectedTransaction.tanggal)}</p>
                </div>

                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Tanggal Input</p>
                  <p>{formatDate(selectedTransaction.tanggalInput)} {selectedTransaction.waktuInput}</p>
                </div>

                {selectedTransaction.catatan && (
                  <div>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Catatan</p>
                    <p className="text-sm italic">{selectedTransaction.catatan}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-[rgb(var(--color-border))] space-y-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => toast.info('Fitur dalam pengembangan')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Edit di Sheets
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
