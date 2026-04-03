import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils';
import {
  TrendingUp,
  FileText,
  CheckCircle2,
  AlertCircle,
  Plus,
  Download,
  MoreVertical,
  ArrowUpRight,
  Loader2,
  X,
  Save,
  Eye,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Record, Category } from '../types';
import { api } from '../services/api';

export default function Dashboard() {
  const [records, setRecords] = useState<Record[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState<Record | null>(null);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [newRecord, setNewRecord] = useState({ title: '', category: 'Gốm Chu Đậu', status: 'Chờ xác thực', priority: 'Medium', description: '' });
  const [toastMsg, setToastMsg] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recordsData, catsData] = await Promise.all([
          api.getRecords(),
          api.getCategories()
        ]);
        setRecords(recordsData);
        setCategories(catsData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = () => setOpenDropdown(null);
    if (openDropdown !== null) document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [openDropdown]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // === NÚT 1: Xuất dữ liệu ===
  const handleExportData = () => {
    const data = {
      records,
      exportedAt: new Date().toISOString(),
      appName: 'Chu Đậu AI'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chudau-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('✅ Đã xuất dữ liệu thành công!');
  };

  // === NÚT 2: Thêm hiện vật ===
  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const id = await api.createRecord(newRecord);
      setRecords([{ ...newRecord, id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...records]);
      setShowAddModal(false);
      setNewRecord({ title: '', category: 'Gốm Chu Đậu', status: 'Chờ xác thực', priority: 'Medium', description: '' });
      showToast('✅ Đã thêm hiện vật mới!');
    } catch (err) {
      alert('Lỗi khi thêm hiện vật. Vui lòng thử lại.');
    }
  };

  // === NÚT 4: Xem báo cáo di sản ===
  const handleViewReport = () => {
    const reportLines = [
      '# BÁO CÁO DI SẢN GỐM CHU ĐẬU',
      `Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}`,
      '',
      `## Tổng quan`,
      `- Tổng hiện vật: ${records.length + 124}`,
      `- Đã giải mã: ${records.length + 86}`,
      `- Cần xác thực: 8`,
      `- Mới nhận diện: 12`,
      '',
      '## Danh sách hiện vật đã ghi nhận',
      ...records.map((r, i) => `${i + 1}. **${r.title}** — ${r.category} — ${r.status}`),
      '',
      '---',
      'Xuất bởi hệ thống Chu Đậu AI'
    ];
    const blob = new Blob([reportLines.join('\n')], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bao-cao-di-san-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('✅ Đã tải báo cáo di sản!');
  };

  // === NÚT 5: Xóa record ===
  const handleDeleteRecord = (index: number) => {
    const item = displayRecords[index];
    if (!item) return;
    if (confirm(`Bạn có chắc muốn xóa "${item.title}"?`)) {
      const updated = records.filter(r => r.id !== item.id);
      setRecords(updated);
      // Update localStorage for production
      localStorage.setItem('chudau_records', JSON.stringify(updated));
      showToast('🗑️ Đã xóa hiện vật.');
    }
    setOpenDropdown(null);
  };

  const defaultRecords = [
    { id: -1, title: 'Bình Tỳ Bà Hoa Lam', category: 'Bình gốm', status: 'Đã giải mã', priority: 'High', description: 'Họa tiết hoa cúc dây mềm mại, biểu tượng cho sự thanh cao.', createdAt: '2026-02-22T10:00:00Z', updatedAt: '2026-02-22T10:00:00Z' },
    { id: -2, title: 'Đĩa Cổ Vẽ Thiên Nga', category: 'Đĩa cổ', status: 'Chờ xác thực', priority: 'Medium', description: 'Hình ảnh thiên nga đang bơi, tượng trưng cho tình yêu và lòng trung thành.', createdAt: '2026-02-21T15:30:00Z', updatedAt: '2026-02-21T15:30:00Z' },
    { id: -3, title: 'Lư Hương Men Ngọc', category: 'Đồ thờ', status: 'Đã giải mã', priority: 'High', description: 'Men ngọc đặc trưng, họa tiết rồng phượng tinh xảo.', createdAt: '2026-02-20T08:45:00Z', updatedAt: '2026-02-20T08:45:00Z' },
    { id: -4, title: 'Thố Gốm Hoa Sen', category: 'Thố gốm', status: 'Đã giải mã', priority: 'Low', description: 'Họa tiết hoa sen cách điệu, mang ý nghĩa tâm linh sâu sắc.', createdAt: '2026-02-19T22:15:00Z', updatedAt: '2026-02-19T22:15:00Z' },
  ];
  const displayRecords: Record[] = records.length > 0 ? records : defaultRecords;

  const stats = [
    { label: 'Tổng hiện vật', value: records.length + 124, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Mới nhận diện', value: 12, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Đã giải mã', value: records.length + 86, icon: CheckCircle2, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Cần xác thực', value: 8, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-24">
      {/* Toast notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-[200] px-6 py-3 bg-emerald-600 text-white rounded-2xl shadow-2xl font-bold text-sm"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tổng quan di sản</h2>
          <p className="text-slate-500 font-medium">Hệ thống giải mã di sản gốm Chu Đậu thông minh.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportData}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all font-bold shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Xuất dữ liệu</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-3 gradient-bg text-white rounded-2xl shadow-xl shadow-emerald-200 hover:scale-105 transition-all font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm hiện vật</span>
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 rounded-[2rem] border-transparent hover:border-emerald-200 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className={cn("p-4 rounded-2xl transition-transform group-hover:scale-110", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center gap-1">
                +12% <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
            <div className="mt-6">
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Hoạt động gần đây</h3>
            <button
              onClick={() => navigate('/library')}
              className="text-sm text-emerald-600 font-bold hover:underline"
            >
              Xem tất cả thư viện
            </button>
          </div>
          <div className="glass-card rounded-[2.5rem] overflow-hidden border-transparent">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Hiện vật</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Loại</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Trạng thái</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Ngày phân tích</th>
                    <th className="px-8 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {displayRecords.map((item, i) => (
                    <tr key={item.id ?? i} className="hover:bg-slate-50/30 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{item.title}</div>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-500">{item.category}</td>
                      <td className="px-8 py-5">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                          item.status === 'Đã giải mã' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                        )}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-xs font-medium">
                        {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                      </td>
                      <td className="px-8 py-5 text-right relative">
                        <button
                          onClick={(e) => { e.stopPropagation(); setOpenDropdown(openDropdown === i ? null : i); }}
                          className="p-2 text-slate-300 hover:text-slate-600 rounded-xl hover:bg-white transition-all"
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>
                        {/* Dropdown menu */}
                        <AnimatePresence>
                          {openDropdown === i && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              className="absolute right-8 top-12 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 py-2 w-48"
                            >
                              <button
                                onClick={() => { setShowDetailModal(item); setOpenDropdown(null); }}
                                className="w-full flex items-center gap-3 px-5 py-3 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-all font-medium"
                              >
                                <Eye className="w-4 h-4" /> Xem chi tiết
                              </button>
                              {item.id > 0 && (
                                <button
                                  onClick={() => handleDeleteRecord(i)}
                                  className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-50 transition-all font-medium"
                                >
                                  <Trash2 className="w-4 h-4" /> Xóa hiện vật
                                </button>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Gợi ý từ AI</h3>
          <div className="glass-card p-8 rounded-[2.5rem] space-y-8 border-transparent">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-100 rounded-2xl">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Xu hướng tìm kiếm</h4>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">Họa tiết "Cá chép hóa rồng" đang được quan tâm nhiều nhất tuần này.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-2xl">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Cần bổ sung dữ liệu</h4>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">Dòng gốm Chu Đậu thế kỷ 15 còn thiếu nhiều thông tin về quy trình nung.</p>
              </div>
            </div>
            <button
              onClick={handleViewReport}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200"
            >
              Xem báo cáo di sản
            </button>
          </div>
        </div>
      </div>

      {/* === MODAL: Thêm hiện vật === */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setShowAddModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <form onSubmit={handleAddRecord} className="p-10 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Thêm hiện vật mới</h3>
                  <button type="button" onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Tên hiện vật</label>
                    <input required type="text" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none font-bold" placeholder="VD: Bình Tỳ Bà Hoa Lam" value={newRecord.title} onChange={e => setNewRecord({ ...newRecord, title: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Loại</label>
                      <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-medium" value={newRecord.category} onChange={e => setNewRecord({ ...newRecord, category: e.target.value })}>
                        <option>Gốm Chu Đậu</option>
                        <option>Bình gốm</option>
                        <option>Đĩa cổ</option>
                        <option>Đồ thờ</option>
                        <option>Thố gốm</option>
                        <option>Đồ dùng</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Trạng thái</label>
                      <select className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-medium" value={newRecord.status} onChange={e => setNewRecord({ ...newRecord, status: e.target.value })}>
                        <option>Chờ xác thực</option>
                        <option>Đã giải mã</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Mô tả</label>
                    <textarea rows={3} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none font-medium leading-relaxed" placeholder="Mô tả ngắn về hiện vật..." value={newRecord.description} onChange={e => setNewRecord({ ...newRecord, description: e.target.value })} />
                  </div>
                </div>
                <div className="flex gap-4 pt-2">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-colors">Hủy</button>
                  <button type="submit" className="flex-1 py-4 gradient-bg text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-xl shadow-emerald-200">
                    <Save className="w-4 h-4" /> Lưu hiện vật
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* === MODAL: Chi tiết hiện vật === */}
      <AnimatePresence>
        {showDetailModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setShowDetailModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl p-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black text-slate-900">{showDetailModal.title}</h3>
                <button onClick={() => setShowDetailModal(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className={cn("px-3 py-1 rounded-full text-xs font-black uppercase", showDetailModal.status === 'Đã giải mã' ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>{showDetailModal.status}</span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">{showDetailModal.category}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{showDetailModal.description || 'Chưa có mô tả chi tiết.'}</p>
                <div className="pt-4 border-t text-xs text-slate-400 space-y-1">
                  <p>📅 Ngày tạo: {new Date(showDetailModal.createdAt).toLocaleDateString('vi-VN')}</p>
                  <p>🔄 Cập nhật: {new Date(showDetailModal.updatedAt).toLocaleDateString('vi-VN')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
