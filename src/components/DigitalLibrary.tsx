import React, { useState } from 'react';
import { cn } from '../utils';
import { Search, Filter, Grid, List as ListIcon, ChevronRight, Info, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_LIBRARY = [
  { id: 1, title: 'Cặp Bình Hoa Lam – Tỳ Bà', period: 'Thế kỷ 15', category: 'Bình gốm', image: '/images/artifacts/binh_hoa_lam_tyba.png', desc: 'Tuyệt tác phong thủy mang ý nghĩa Âm Dương hòa hợp, tượng trưng cho hạnh phúc vợ chồng. Bình Hoa Lam mang tính Dương, hình trụ khỏe khoắn; bình Tỳ Bà mang tính Âm, dáng mềm mại. Sản phẩm vẽ thủ công, men tro trấu.', sourceUrl: '' },
  { id: 2, title: 'Bình Gốm Hoa Lam Vẽ Thiên Nga', period: 'Thế kỷ 15', category: 'Bình gốm', image: '/images/artifacts/binh_thien_nga.png', desc: 'Bảo vật Quốc gia, chiếc bình gốm hoa lam thuộc sưu tập độc bản trong tàu cổ Cù Lao Chàm. Cao 56,5cm, trang trí 7 băng hoa văn với bốn chim Thiên Nga theo chủ đề phi minh túc thực, có nguồn gốc từ lò gốm Chu Đậu.', sourceUrl: 'https://vnmh.com.vn/vi/Articles/1001/28550/bao-vat-quoc-gia-binh-gom-hoa-lam-ve-thien-nga.html' },
  { id: 3, title: 'Gốm Men Ngọc Việt Nam', period: 'Thế kỷ 13-15', category: 'Đồ thờ', image: '/images/artifacts/gom_men_ngoc.png', desc: 'Dòng gốm men ngọc Việt Nam với bản sắc riêng biệt, phát triển qua các thời Lý, Trần, Lê Sơ. Men ngọc đặc trưng từ các lò gốm Chu Đậu, Hùng Thắng (Hải Dương), thể hiện truyền thống gốm sứ không thể trộn lẫn.', sourceUrl: 'https://baotanglichsuquocgia.vn/vi/Articles/3101/71307/gom-men-ngoc-viet-nam.html' },
  { id: 4, title: 'Bộ Sưu Tập Hoa Sen Trên Gốm', period: 'Thế kỷ 14', category: 'Thố gốm', image: '/images/artifacts/tho_hoa_sen.png', desc: 'Bộ sưu tập cổ vật có hình hoa sen độc đáo, quý giá. Hoa sen có vai trò đặc biệt cả về tâm linh và văn hóa trong đời sống người Việt, được các nghệ nhân thể hiện tinh tế qua các đồ án trang trí.', sourceUrl: 'https://baotanglichsu.vn/vi/Articles/2001/65584/ngam-bo-suu-tap-hoa-sen-tren-gom-djoc-djao.html' },
  { id: 5, title: 'Bình Vôi Cổ', period: 'Thế kỷ 17', category: 'Đồ dùng', image: '/images/artifacts/binh_voi_co.png', desc: 'Không đơn thuần là vật chứa vôi phục vụ tập tục ăn trầu, bình vôi trải qua bao đời còn có mối liên hệ khăng khít với truyền thống văn hóa, đặc biệt sự tích trầu cau và tục ăn trầu của người Việt.', sourceUrl: 'https://vietnam.vnanet.vn/vietnamese/tin-tuc/binh-voi-trong-van-hoa-viet-125266.html' },
  { id: 6, title: 'Bộ Chân Đèn và Lư Hương Thời Mạc', period: 'Thế kỷ 16', category: 'Đồ thờ', image: '/images/artifacts/chan_den_lu_huong.png', desc: 'Bảo vật Quốc gia, niên đại 1590, nguyên vẹn và duy nhất. Hoa văn tinh xảo với phong cách bổ ô đắp nổi để mộc, kết hợp vẽ lam dưới men đặc trưng gốm sứ thời Mạc. Do thợ gốm Bát Tràng chế tạo.', sourceUrl: 'https://www.vietnamplus.vn/can-canh-bao-vat-quoc-gia-bo-chan-den-va-lu-huong-gom-men-thoi-mac-post952149.vnp' },
];

const CATEGORIES = ['Tất cả', 'Bình gốm', 'Đồ thờ', 'Thố gốm', 'Đồ dùng'];
const PERIODS = ['Tất cả', 'Thế kỷ 13-15', 'Thế kỷ 14', 'Thế kỷ 15', 'Thế kỷ 16', 'Thế kỷ 17'];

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
                <div className="pt-4 border-t text-xs text-slate-400 space-y-1">
                  <p>📍 Nguồn gốc: Làng gốm Chu Đậu, Hải Dương</p>
                  <p>🏛️ Thuộc bộ sưu tập: Di sản gốm Chu Đậu</p>
                  {selectedItem.sourceUrl && (
                    <a
                      href={selectedItem.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-semibold hover:bg-emerald-100 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Xem bài viết gốc
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
