import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { FileText, Download, Mail, FileBarChart, TrendingUp, Calendar } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { toast } from 'sonner@2.0.3';

type ReportPeriod = 'this-month' | 'last-month' | 'quarter' | 'year' | 'custom';
type ReportOrientation = 'portrait' | 'landscape';

export function ReportPage() {
  const [period, setPeriod] = useState<ReportPeriod>('this-month');
  const [orientation, setOrientation] = useState<ReportOrientation>('portrait');
  const [includeKPI, setIncludeKPI] = useState(true);
  const [includeTrend, setIncludeTrend] = useState(true);
  const [includeTopStores, setIncludeTopStores] = useState(true);
  const [includeSummaryTable, setIncludeSummaryTable] = useState(true);
  const [notes, setNotes] = useState('');

  const handleDownloadPDF = () => {
    toast.success('PDF sedang dibuat...');
    setTimeout(() => {
      toast.success('PDF berhasil diunduh!');
    }, 2000);
  };

  const handleScheduleEmail = () => {
    toast.info('Fitur penjadwalan email akan segera tersedia');
  };

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div>
        <h1>Report</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Buat dan ekspor laporan keuangan
        </p>
      </div>

      {/* Quick Reports */}
      <div>
        <h3 className="mb-4">Laporan Siap Unduh</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Monthly Summary */}
          <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 hover:shadow-l2 transition-shadow cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                <FileBarChart className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="mb-1">Ringkasan Bulanan</h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                  KPI, tren harian, top toko & items
                </p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handleDownloadPDF}
                  className="w-full group-hover:grad-primary group-hover:text-white transition-all"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Unduh PDF
                </Button>
              </div>
            </div>
          </Card>

          {/* Month to Month Comparison */}
          <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 hover:shadow-l2 transition-shadow cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="mb-1">Perbandingan M2M</h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                  Perbandingan bulan-ke-bulan dengan delta
                </p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handleDownloadPDF}
                  className="w-full group-hover:grad-primary group-hover:text-white transition-all"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Unduh PDF
                </Button>
              </div>
            </div>
          </Card>

          {/* Cashflow */}
          <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 hover:shadow-l2 transition-shadow cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-violet-600 dark:text-violet-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="mb-1">Cashflow</h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                  Pemasukan vs pengeluaran
                </p>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={handleDownloadPDF}
                  className="w-full group-hover:grad-primary group-hover:text-white transition-all"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Unduh PDF
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Custom Export Panel */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <h3>Ekspor PDF Kustom</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
            Sesuaikan konten dan format laporan Anda
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Period Selection */}
          <div className="space-y-2">
            <Label>Periode</Label>
            <Select value={period} onValueChange={(v) => setPeriod(v as ReportPeriod)}>
              <SelectTrigger>
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-month">Bulan Ini (Oktober 2025)</SelectItem>
                <SelectItem value="last-month">Bulan Lalu (September 2025)</SelectItem>
                <SelectItem value="quarter">Kuartal Ini (Q4 2025)</SelectItem>
                <SelectItem value="year">Tahun Ini (2025)</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Content Selection */}
          <div className="space-y-3">
            <Label>Konten Laporan</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="kpi" 
                  checked={includeKPI}
                  onCheckedChange={(checked) => setIncludeKPI(checked as boolean)}
                />
                <label
                  htmlFor="kpi"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  KPI Utama (Total, Jumlah Transaksi, Rata-rata)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="trend" 
                  checked={includeTrend}
                  onCheckedChange={(checked) => setIncludeTrend(checked as boolean)}
                />
                <label
                  htmlFor="trend"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Tren Harian (Grafik area)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="topstores" 
                  checked={includeTopStores}
                  onCheckedChange={(checked) => setIncludeTopStores(checked as boolean)}
                />
                <label
                  htmlFor="topstores"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Top 10 Toko & Items
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="table" 
                  checked={includeSummaryTable}
                  onCheckedChange={(checked) => setIncludeSummaryTable(checked as boolean)}
                />
                <label
                  htmlFor="table"
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Tabel Ringkas Transaksi
                </label>
              </div>
            </div>
          </div>

          {/* Orientation */}
          <div className="space-y-2">
            <Label>Orientasi</Label>
            <Select value={orientation} onValueChange={(v) => setOrientation(v as ReportOrientation)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="portrait">Portrait (A4 Vertikal)</SelectItem>
                <SelectItem value="landscape">Landscape (A4 Horizontal)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Company Footer */}
          <div className="flex items-center space-x-2">
            <Checkbox id="footer" defaultChecked />
            <label
              htmlFor="footer"
              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
            >
              Sertakan logo & footer perusahaan
            </label>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Catatan (Opsional)</Label>
            <Textarea
              id="notes"
              placeholder="Tambahkan catatan yang akan disertakan dalam laporan..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Preview Section */}
          <div className="rounded-lg border-2 border-dashed border-[rgb(var(--color-border))] p-6 bg-[rgb(var(--color-bg))]">
            <div className="text-center space-y-2">
              <FileText className="w-12 h-12 mx-auto text-[rgb(var(--color-text-secondary))]" />
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                Preview PDF akan muncul di sini
              </p>
              <Badge variant="outline">
                {orientation === 'portrait' ? 'A4 Portrait' : 'A4 Landscape'} • {period === 'this-month' ? 'Oktober 2025' : 'Custom'}
              </Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button 
              className="flex-1 grad-primary hover:opacity-90 transition-opacity"
              onClick={handleDownloadPDF}
            >
              <Download className="w-4 h-4 mr-2" />
              Unduh PDF
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleScheduleEmail}
            >
              <Mail className="w-4 h-4 mr-2" />
              Jadwalkan via Email
            </Button>
          </div>
        </div>
      </Card>

      {/* Template Info */}
      <Card className="p-6 border-[rgb(var(--color-border))] bg-blue-50 dark:bg-blue-950/20">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-blue-900 dark:text-blue-100 mb-1">Template PDF</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              PDF akan berisi header dengan logo FortSolve dan judul laporan, konten sesuai pilihan, 
              dan footer dengan nomor halaman dan timestamp. Margin standar 16-20mm untuk semua sisi.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
