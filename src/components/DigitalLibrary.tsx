import React, { useState } from 'react';
import { cn } from '../utils';
import { Search, Filter, Grid, List as ListIcon, ChevronRight, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_LIBRARY = [
  { id: 1, title: 'Bình Tỳ Bà Hoa Lam', period: 'Thế kỷ 15', category: 'Bình gốm', image: 'https://picsum.photos/seed/pot1/400/300', desc: 'Họa tiết hoa cúc dây mềm mại, biểu tượng cho sự thanh cao.' },
  { id: 2, title: 'Đĩa Cổ Vẽ Thiên Nga', period: 'Thế kỷ 16', category: 'Đĩa cổ', image: 'https://picsum.photos/seed/pot2/400/300', desc: 'Hình ảnh thiên nga đang bơi, tượng trưng cho tình yêu và lòng trung thành.' },
  { id: 3, title: 'Lư Hương Men Ngọc', period: 'Thế kỷ 15', category: 'Đồ thờ', image: 'https://picsum.photos/seed/pot3/400/300', desc: 'Men ngọc đặc trưng, họa tiết rồng phượng tinh xảo.' },
  { id: 4, title: 'Thố Gốm Hoa Sen', period: 'Thế kỷ 14', category: 'Thố gốm', image: 'https://picsum.photos/seed/pot4/400/300', desc: 'Họa tiết hoa sen cách điệu, mang ý nghĩa tâm linh sâu sắc.' },
  { id: 5, title: 'Bình Vôi Cổ', period: 'Thế kỷ 17', category: 'Đồ dùng', image: 'https://picsum.photos/seed/pot5/400/300', desc: 'Vật dụng quen thuộc trong đời sống người Việt xưa.' },
  { id: 6, title: 'Chân Đèn Gốm', period: 'Thế kỷ 16', category: 'Đồ thờ', image: 'https://picsum.photos/seed/pot6/400/300', desc: 'Kỹ thuật đắp nổi hoa văn cực kỳ tinh vi.' },
];

const CATEGORIES = ['Tất cả', 'Bình gốm', 'Đĩa cổ', 'Đồ thờ', 'Thố gốm', 'Đồ dùng'];
const PERIODS = ['Tất cả', 'Thế kỷ 14', 'Thế kỷ 15', 'Thế kỷ 16', 'Thế kỷ 17'];

export default function DigitalLibrary() {
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilter, setShowFilter] = useState(false);
  const [filterCategory, setFilterCategory] = useState('Tất cả');
  const [filterPeriod, setFilterPeriod] = useState('Tất cả');
  const [selectedItem, setSelectedItem] = useState<typeof MOCK_LIBRARY[0] | null>(null);

  // Filter logic
  const filteredItems = MOCK_LIBRARY.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === 'Tất cả' || item.category === filterCategory;
    const matchPeriod = filterPeriod === 'Tất cả' || item.period === filterPeriod;
    return matchSearch && matchCategory && matchPeriod;
  });

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Thư viện số Chu Đậu</h2>
          <p className="text-slate-500">Khám phá kho tàng di sản gốm sứ qua các thời kỳ.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 border rounded-xl">
          <button 
            onClick={() => setView('grid')}
            className={cn("p-2 rounded-lg transition-all", view === 'grid' ? "bg-emerald-50 text-emerald-600" : "text-slate-400")}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setView('list')}
            className={cn("p-2 rounded-lg transition-all", view === 'list' ? "bg-emerald-50 text-emerald-600" : "text-slate-400")}
          >
            <ListIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Tìm kiếm hiện vật, thời kỳ, họa tiết..." 
            className="w-full pl-12 pr-4 py-3 bg-white border rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => setShowFilter(!showFilter)}
          className={cn(
            "px-6 py-3 border rounded-2xl font-medium flex items-center gap-2 transition-colors",
            showFilter ? "bg-emerald-50 border-emerald-500 text-emerald-700" : "bg-white text-slate-600 hover:bg-slate-50"
          )}
        >
          <Filter className="w-5 h-5" />
          Bộ lọc
          {(filterCategory !== 'Tất cả' || filterPeriod !== 'Tất cả') && (
            <span className="w-2 h-2 bg-emerald-500 rounded-full" />
          )}
        </button>
      </div>

      {/* === NÚT 9: Bộ lọc Panel === */}
      <AnimatePresence>
        {showFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-3xl border p-6 space-y-4">
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">Danh mục</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setFilterCategory(cat)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        filterCategory === cat ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 block">Thời kỳ</label>
                <div className="flex flex-wrap gap-2">
                  {PERIODS.map(period => (
                    <button
                      key={period}
                      onClick={() => setFilterPeriod(period)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        filterPeriod === period ? "bg-blue-500 text-white shadow-lg shadow-blue-200" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              {(filterCategory !== 'Tất cả' || filterPeriod !== 'Tất cả') && (
                <button
                  onClick={() => { setFilterCategory('Tất cả'); setFilterPeriod('Tất cả'); }}
                  className="text-xs text-red-500 font-bold hover:underline"
                >
                  ✕ Xóa tất cả bộ lọc
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results count */}
      <p className="text-xs text-slate-400 font-bold">Hiển thị {filteredItems.length} / {MOCK_LIBRARY.length} hiện vật</p>

      <div className={cn(
        "grid gap-6",
        view === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
      )}>
        {filteredItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "glass-card rounded-3xl overflow-hidden group cursor-pointer",
              view === 'list' && "flex flex-col md:flex-row"
            )}
          >
            <div className={cn(
              "relative overflow-hidden",
              view === 'grid' ? "aspect-[4/3]" : "md:w-64 aspect-square"
            )}>
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-700 text-xs font-bold rounded-full shadow-sm">
                  {item.period}
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{item.title}</h4>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{item.category}</span>
              </div>
              <p className="text-sm text-slate-500 line-clamp-2 mb-6">{item.desc}</p>
              <div className="mt-auto flex items-center justify-between">
                {/* === NÚT 10: Chi tiết hiện vật === */}
                <button
                  onClick={() => setSelectedItem(item)}
                  className="flex items-center gap-1 text-emerald-600 font-semibold text-sm hover:gap-2 transition-all"
                >
                  Chi tiết hiện vật <ChevronRight className="w-4 h-4" />
                </button>
                {/* === NÚT 11: Info === */}
                <button
                  onClick={() => setSelectedItem(item)}
                  className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                >
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 opacity-50">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="font-bold text-slate-500">Không tìm thấy hiện vật phù hợp</p>
          <p className="text-sm text-slate-400 mt-1">Thử thay đổi từ khóa hoặc bộ lọc</p>
        </div>
      )}

      {/* === MODAL: Chi tiết hiện vật === */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-8 right-8">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-emerald-700 text-xs font-bold rounded-full shadow-sm">
                    {selectedItem.period}
                  </span>
                  <h3 className="text-3xl font-black text-white mt-3 drop-shadow-lg">{selectedItem.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-xl text-slate-600 hover:bg-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex gap-3">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase">{selectedItem.category}</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">{selectedItem.period}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg">{selectedItem.desc}</p>
                <div className="pt-4 border-t text-xs text-slate-400">
                  <p>📍 Nguồn gốc: Làng gốm Chu Đậu, Hải Dương</p>
                  <p>🏛️ Thuộc bộ sưu tập: Di sản gốm Chu Đậu</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
