import { useState, useMemo } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { TrendingUp, TrendingDown, Receipt, Calendar, Wallet, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { mockTransactions, formatRupiah, formatDate } from '../../lib/mock-data';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { Badge } from '../ui/badge';

type DateRange = 'today' | 'week' | 'month' | '30days' | 'custom';

// Warna palette yang eye-catching dan accessible
const COLORS = [
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#3B82F6', // Blue
  '#EC4899', // Pink
  '#8B5CF6', // Violet
  '#14B8A6', // Teal
  '#F97316', // Orange
  '#6366F1', // Indigo
  '#EF4444', // Red
  '#06B6D4', // Cyan
];

export function OverviewPage() {
  const [dateRange, setDateRange] = useState<DateRange>('30days');

  // Filter transactions based on date range
  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return mockTransactions.filter(tx => {
      const txDate = new Date(tx.tanggal);
      
      switch (dateRange) {
        case 'today':
          return txDate >= today;
        case 'week':
          const weekAgo = new Date(today);
          weekAgo.setDate(weekAgo.getDate() - 7);
          return txDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(today);
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return txDate >= monthAgo;
        case '30days':
        default:
          const thirtyDaysAgo = new Date(today);
          thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
          return txDate >= thirtyDaysAgo;
      }
    });
  }, [dateRange]);

  // Calculate KPIs
  const kpis = useMemo(() => {
    const pendapatan = filteredTransactions
      .filter(tx => tx.tipe === 'Pendapatan')
      .reduce((sum, tx) => sum + tx.total, 0);
    
    const pengeluaran = filteredTransactions
      .filter(tx => tx.tipe === 'Pengeluaran')
      .reduce((sum, tx) => sum + tx.total, 0);
    
    const labaBersih = pendapatan - pengeluaran;
    const totalCount = filteredTransactions.length;
    
    // Calculate days for average
    const dates = [...new Set(filteredTransactions.map(tx => tx.tanggal))];
    const days = dates.length || 1;
    
    // Top kategori pendapatan
    const kategoriPendapatan = filteredTransactions
      .filter(tx => tx.tipe === 'Pendapatan')
      .reduce((acc, tx) => {
        acc[tx.kategori] = (acc[tx.kategori] || 0) + tx.total;
        return acc;
      }, {} as Record<string, number>);
    
    const topKategori = Object.entries(kategoriPendapatan)
      .sort(([, a], [, b]) => b - a)[0] || ['N/A', 0];
    
    return {
      pendapatan,
      pengeluaran,
      labaBersih,
      totalCount,
      days,
      topKategori: { name: topKategori[0], value: topKategori[1] }
    };
  }, [filteredTransactions]);

  // Daily cashflow data (both income and expense)
  const dailyCashflowData = useMemo(() => {
    const dailyData = filteredTransactions.reduce((acc, tx) => {
      const date = tx.tanggal;
      if (!acc[date]) {
        acc[date] = { pendapatan: 0, pengeluaran: 0 };
      }
      if (tx.tipe === 'Pendapatan') {
        acc[date].pendapatan += tx.total;
      } else {
        acc[date].pengeluaran += tx.total;
      }
      return acc;
    }, {} as Record<string, { pendapatan: number; pengeluaran: number }>);
    
    return Object.entries(dailyData)
      .map(([date, data]) => ({
        date: formatDate(date, 'DD/MM/YYYY'),
        pendapatan: data.pendapatan,
        pengeluaran: data.pengeluaran,
        laba: data.pendapatan - data.pengeluaran
      }))
      .sort((a, b) => {
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return dateA.localeCompare(dateB);
      })
      .slice(-14); // Last 14 days
  }, [filteredTransactions]);

  // Top categories
  const topCategoriesData = useMemo(() => {
    const categoryTotals = filteredTransactions.reduce((acc, tx) => {
      const key = `${tx.tipe} - ${tx.kategori}`;
      acc[key] = (acc[key] || 0) + tx.total;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(categoryTotals)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  }, [filteredTransactions]);

  // Kategori breakdown for pie chart
  const kategoriBreakdown = useMemo(() => {
    const pengeluaranByKategori = filteredTransactions
      .filter(tx => tx.tipe === 'Pengeluaran')
      .reduce((acc, tx) => {
        acc[tx.kategori] = (acc[tx.kategori] || 0) + tx.total;
        return acc;
      }, {} as Record<string, number>);
    
    const sorted = Object.entries(pengeluaranByKategori)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    
    const top5 = sorted.slice(0, 5);
    const othersValue = sorted.slice(5).reduce((sum, item) => sum + item.value, 0);
    
    if (othersValue > 0) {
      top5.push({ name: 'Lainnya', value: othersValue });
    }
    
    return top5;
  }, [filteredTransactions]);

  // Profit margin daily
  const profitMarginData = useMemo(() => {
    return dailyCashflowData.map(item => ({
      ...item,
      margin: item.pendapatan > 0 ? ((item.laba / item.pendapatan) * 100) : 0
    }));
  }, [dailyCashflowData]);

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Overview</h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Ringkasan keuangan & cashflow UMKM Anda
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <Select value={dateRange} onValueChange={(v) => setDateRange(v as DateRange)}>
            <SelectTrigger className="w-[160px]">
              <Calendar className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hari ini</SelectItem>
              <SelectItem value="week">Minggu ini</SelectItem>
              <SelectItem value="month">Bulan ini</SelectItem>
              <SelectItem value="30days">30 Hari</SelectItem>
              <SelectItem value="custom">Custom</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Pendapatan */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 animate-slide-in relative overflow-hidden group hover:shadow-l2 transition-shadow">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Pendapatan</p>
              <h2 className="mt-2 text-green-600 dark:text-green-400">{formatRupiah(kpis.pendapatan)}</h2>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 dark:text-green-400">
                <ArrowUpRight className="w-4 h-4" />
                <span>Income</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* Total Pengeluaran */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 animate-slide-in relative overflow-hidden group hover:shadow-l2 transition-shadow" style={{ animationDelay: '50ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Pengeluaran</p>
              <h2 className="mt-2 text-orange-600 dark:text-orange-400">{formatRupiah(kpis.pengeluaran)}</h2>
              <div className="flex items-center gap-1 mt-2 text-sm text-orange-600 dark:text-orange-400">
                <ArrowDownRight className="w-4 h-4" />
                <span>Expense</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* Laba Bersih */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 animate-slide-in relative overflow-hidden group hover:shadow-l2 transition-shadow" style={{ animationDelay: '100ms' }}>
          <div className={`absolute inset-0 bg-gradient-to-br ${
            kpis.labaBersih >= 0 
              ? 'from-blue-500/10 to-cyan-500/5' 
              : 'from-red-500/10 to-rose-500/5'
          } opacity-0 group-hover:opacity-100 transition-opacity`} />
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">Laba Bersih</p>
              <h2 className={`mt-2 ${
                kpis.labaBersih >= 0 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>{formatRupiah(kpis.labaBersih)}</h2>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-2">
                {kpis.labaBersih >= 0 ? '✓ Profit' : '⚠ Loss'}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
              kpis.labaBersih >= 0 
                ? 'bg-gradient-to-br from-blue-500 to-cyan-600' 
                : 'bg-gradient-to-br from-red-500 to-rose-600'
            }`}>
              <Wallet className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        {/* Jumlah Transaksi */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1 animate-slide-in relative overflow-hidden group hover:shadow-l2 transition-shadow" style={{ animationDelay: '150ms' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Transaksi</p>
              <h2 className="mt-2 text-violet-600 dark:text-violet-400">{kpis.totalCount}</h2>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-2">
                {(kpis.totalCount / kpis.days).toFixed(1)} transaksi/hari
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Receipt className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6">
        {/* Cashflow Chart - Income vs Expense */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3>Cashflow Harian</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Pendapatan vs Pengeluaran
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={dailyCashflowData}>
              <defs>
                <linearGradient id="colorPendapatan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.05}/>
                </linearGradient>
                <linearGradient id="colorPengeluaran" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.05}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" strokeOpacity={0.3} />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11, fill: 'rgb(var(--color-text-secondary))' }}
                tickMargin={10}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }}
                tickFormatter={(value) => {
                  if (value >= 1000000) return `${(value / 1000000)}M`;
                  if (value >= 1000) return `${(value / 1000)}K`;
                  return value;
                }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => [formatRupiah(value), '']}
                labelStyle={{ fontWeight: 600, marginBottom: '4px' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '10px' }}
                iconType="circle"
              />
              <Area 
                type="monotone" 
                dataKey="pendapatan" 
                stroke="#10B981" 
                fill="url(#colorPendapatan)" 
                strokeWidth={3}
                name="Pendapatan"
                dot={{ fill: '#10B981', r: 4 }}
                activeDot={{ r: 6, fill: '#10B981', stroke: '#fff', strokeWidth: 2 }}
              />
              <Area 
                type="monotone" 
                dataKey="pengeluaran" 
                stroke="#F59E0B" 
                fill="url(#colorPengeluaran)" 
                strokeWidth={3}
                name="Pengeluaran"
                dot={{ fill: '#F59E0B', r: 4 }}
                activeDot={{ r: 6, fill: '#F59E0B', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Second Row Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kategori Pengeluaran */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
          <div className="flex items-center justify-between mb-4">
            <h3>Kategori Pengeluaran</h3>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={kategoriBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                  labelLine={{ stroke: 'rgb(var(--color-text-secondary))', strokeWidth: 1 }}
                >
                  {kategoriBreakdown.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]}
                      stroke="rgb(var(--color-surface))"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgb(var(--color-surface))',
                    border: '1px solid rgb(var(--color-border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value: number) => [formatRupiah(value), 'Total']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 w-full md:w-auto max-h-60 overflow-y-auto pr-2">
              {kategoriBreakdown.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-4 h-4 rounded-md flex-shrink-0 shadow-sm" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-[rgb(var(--color-text-secondary))] truncate flex-1 max-w-[120px]">{item.name}</span>
                  <span className="whitespace-nowrap font-medium text-xs">{formatRupiah(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Top Categories Chart */}
        <Card className="p-6 border-[rgb(var(--color-border))] shadow-l1">
          <div className="flex items-center justify-between mb-4">
            <h3>Top 10 Kategori</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={topCategoriesData} layout="vertical">
              <defs>
                <linearGradient id="colorBar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1B5E20" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#00BFA6" stopOpacity={1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" strokeOpacity={0.3} />
              <XAxis 
                type="number" 
                tick={{ fontSize: 11, fill: 'rgb(var(--color-text-secondary))' }}
                tickFormatter={(value) => {
                  if (value >= 1000000) return `${(value / 1000000)}M`;
                  if (value >= 1000) return `${(value / 1000)}K`;
                  return value;
                }}
              />
              <YAxis 
                type="category" 
                dataKey="category" 
                tick={{ fontSize: 10, fill: 'rgb(var(--color-text-secondary))' }}
                width={140}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number) => [formatRupiah(value), 'Total']}
                cursor={{ fill: 'rgba(0, 191, 166, 0.1)' }}
              />
              <Bar 
                dataKey="total" 
                fill="url(#colorBar)" 
                radius={[0, 8, 8, 0]}
                maxBarSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Preview Table */}
      <Card className="border-[rgb(var(--color-border))] shadow-l1">
        <div className="p-6 border-b border-[rgb(var(--color-border))]">
          <div className="flex items-center justify-between">
            <h3>Transaksi Terbaru</h3>
            <Button 
              variant="outline" 
              size="sm"
              className="flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Lihat Semua
            </Button>
          </div>
        </div>
        
        {/* Mobile: Cards */}
        <div className="md:hidden space-y-3 p-4">
          {filteredTransactions.slice(0, 8).map((tx) => (
            <div 
              key={tx.id} 
              className={`p-4 rounded-xl border-l-4 ${
                tx.tipe === 'Pendapatan' 
                  ? 'border-l-green-500 bg-green-50 dark:bg-green-950/20' 
                  : 'border-l-orange-500 bg-orange-50 dark:bg-orange-950/20'
              } space-y-2 shadow-sm`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs text-[rgb(var(--color-text-secondary))]">{formatDate(tx.tanggal)}</p>
                  <h3 className={`mt-1 ${tx.tipe === 'Pendapatan' ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                    {tx.tipe === 'Pendapatan' ? '+' : '-'}{formatRupiah(tx.total)}
                  </h3>
                </div>
                <Badge 
                  variant={tx.tipe === 'Pendapatan' ? 'default' : 'secondary'}
                  className={tx.tipe === 'Pendapatan' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' 
                    : 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300'
                  }
                >
                  {tx.tipe}
                </Badge>
              </div>
              <p className="text-sm font-medium">{tx.deskripsi}</p>
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">{tx.pihak}</p>
            </div>
          ))}
        </div>

        {/* Desktop: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[rgb(var(--color-bg))] border-b border-[rgb(var(--color-border))]">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">ID</th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">Tanggal</th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">Tipe</th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">Deskripsi</th>
                <th className="px-6 py-3 text-left text-xs text-[rgb(var(--color-text-secondary))]">Pihak</th>
                <th className="px-6 py-3 text-right text-xs text-[rgb(var(--color-text-secondary))]">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgb(var(--color-border))]">
              {filteredTransactions.slice(0, 8).map((tx, index) => (
                <tr 
                  key={tx.id} 
                  className={`${
                    index % 2 === 0 ? 'bg-[rgb(var(--color-surface))]' : 'bg-[rgb(var(--color-bg))]'
                  } hover:bg-[rgb(var(--color-border))]/20 transition-colors`}
                >
                  <td className="px-6 py-4 text-sm font-medium">{tx.id}</td>
                  <td className="px-6 py-4 text-sm whitespace-nowrap">{formatDate(tx.tanggal)}</td>
                  <td className="px-6 py-4">
                    <Badge 
                      variant={tx.tipe === 'Pendapatan' ? 'default' : 'secondary'}
                      className={tx.tipe === 'Pendapatan' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                      }
                    >
                      {tx.tipe}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm max-w-xs truncate">{tx.deskripsi}</td>
                  <td className="px-6 py-4 text-sm">{tx.pihak}</td>
                  <td className={`px-6 py-4 text-sm text-right whitespace-nowrap font-semibold ${
                    tx.tipe === 'Pendapatan' ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'
                  }`}>
                    {tx.tipe === 'Pendapatan' ? '+' : '-'}{formatRupiah(tx.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
