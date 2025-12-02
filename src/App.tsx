import React, { useState } from 'react';
import { Briefcase, CheckSquare, BookOpen, Plus, Trash2, Trophy, Settings, Droplet, Sun, Wind, MapPin } from 'lucide-react';

// --- Types ---
interface GearSetup { id: number; type: string; rod: string; reel: string; line: string; leader: string; lure: string; target: string; hook: string; drag: string; color: string; }
interface ChecklistItem { name: string; checked: boolean; }
interface ChecklistCategory { category: string; items: ChecklistItem[]; }
interface LogEntry { id: number; timestamp: Date; species: string; weight: string; lure: string; }

// --- Data ---
const GEAR_SETUPS: GearSetup[] = [
  { id: 1, type: 'Casting (GT/Monster)', rod: 'Hot’s GIPANG 琉神 79XH', reel: 'Shimano Stella 14000 XH', line: 'PE 8', leader: '150lb - 170lb Nylon', lure: 'Maria Rapido F230 / Duck Dive F230', target: 'GT, 巨型吞拿', hook: 'BKK Raptor-Z 5/0 (腹) + Kudako 7/0 (尾)', drag: '7-9kg', color: 'bg-red-50 border-red-200' },
  { id: 2, type: 'Light Casting (Reef)', rod: 'Zenaq Fokeeto FC73-3', reel: 'Shimano 6000 XH', line: 'PE 3 - 4', leader: '50lb - 60lb Nylon', lure: 'Jackson Pintail / Rapido F160', target: '藍鰭鰺, 紅槽, 泰星斑', hook: 'ST-56 #1/0', drag: '3-4kg', color: 'bg-blue-50 border-blue-200' },
  { id: 3, type: 'Monster Jigging (Spinning)', rod: 'Zenaq Ikari FS56-J10 (直柄)', reel: 'Daiwa Saltiga 14000 P', line: 'PE 5 - 6', leader: '100lb+ Fluoro + 防咬線', lure: '鐵板 350g - 450g (全銀/藍銀)', target: '巨型狗牙吞拿, 巨型石斑', hook: 'BKK SF8070 鋼絲鉤 7/0', drag: '7kg+', color: 'bg-purple-50 border-purple-200' },
  { id: 4, type: 'Deep Slow Jigging', rod: 'Takami MOZ 624 LM', reel: 'SOM Blue Heaven L80 Mid', line: 'PE 4', leader: '70lb - 80lb Fluoro', lure: '鐵板 250g - 350g (斑馬夜光)', target: '深場大物, 綜合魚種', hook: 'Shout! Twin Spark 4/0', drag: '5-7kg', color: 'bg-orange-50 border-orange-200' },
  { id: 5, type: 'Technical Slow Pitch', rod: 'Deepliner Prime 60 #3', reel: 'SOM OGM Blue Heaven 30', line: 'PE 2.5 - 3', leader: '40lb - 50lb Fluoro', lure: '鐵板 150g - 220g (紅金/鐳射)', target: '紅槽, 吞拿, 技術型魚種', hook: 'Decoy DJ-88 3/0', drag: '3-5kg', color: 'bg-green-50 border-green-200' }
];

const INITIAL_CHECKLIST: ChecklistCategory[] = [
  { category: 'Casting 路亞', items: [ { name: 'Maria Rapido F230 (沙甸/飛魚)', checked: false }, { name: 'Maria Duck Dive F230 (透光/黑)', checked: false }, { name: 'Halco Roosta 195 (白頭紅)', checked: false }, { name: 'Jackson Pintail 40g/48g (x2)', checked: false }, { name: 'Shimano Strong Assassin', checked: false } ]},
  { category: 'Jigging 鐵板 (共20-30支)', items: [ { name: '斑馬夜光 (250g-300g) x8', checked: false }, { name: '全銀/藍銀 (350g-400g) x6', checked: false }, { name: '紅金/綠金 (200g-300g) x4', checked: false }, { name: '輕量 (150g-180g) x4', checked: false } ]},
  { category: '鉤具 & 配件', items: [ { name: 'BKK Raptor-Z 4/0 & 5/0', checked: false }, { name: 'Shout Kudako 6/0 & 7/0', checked: false }, { name: '防咬鋼絲鉤 (BKK SF8070)', checked: false }, { name: '慢搖雙鉤 (Shout/Decoy)', checked: false }, { name: '高強度 Split Ring (#8, #9)', checked: false }, { name: '實心環 Solid Ring', checked: false }, { name: '170lb Nylon Leader', checked: false }, { name: '100lb+ Carbon Leader', checked: false }, { name: 'FG 結輔助器 / 火機', checked: false }, { name: '路亞鉗 (開大環用)', checked: false } ]}
];

// --- Components ---
const GearCard: React.FC<{ setup: GearSetup }> = ({ setup }) => (
  <div className={`p-4 rounded-xl border mb-4 shadow-sm ${setup.color}`}>
    <div className="flex justify-between items-start mb-2">
      <h3 className="font-bold text-lg text-slate-800">{setup.type}</h3>
      <span className="text-xs font-mono px-2 py-1 bg-white rounded border border-slate-200">ID: #{setup.id}</span>
    </div>
    <div className="space-y-2 text-sm">
      <div className="flex items-center gap-2"><span className="font-semibold w-12 text-slate-500">竿:</span><span className="font-medium">{setup.rod}</span></div>
      <div className="flex items-center gap-2"><span className="font-semibold w-12 text-slate-500">輪:</span><span className="font-medium">{setup.reel}</span></div>
      <div className="grid grid-cols-2 gap-2 mt-2 bg-white/60 p-2 rounded">
        <div><span className="text-slate-500 text-xs">主線:</span> <div className="font-semibold">{setup.line}</div></div>
        <div><span className="text-slate-500 text-xs">前導:</span> <div className="font-semibold text-red-600">{setup.leader}</div></div>
        <div><span className="text-slate-500 text-xs">Drag:</span> <div className="font-semibold">{setup.drag}</div></div>
        <div><span className="text-slate-500 text-xs">鉤型:</span> <div className="font-semibold text-xs leading-tight">{setup.hook}</div></div>
      </div>
      <div className="mt-2 text-xs text-slate-600 bg-white/40 p-2 rounded italic">" {setup.lure} "</div>
    </div>
  </div>
);

const ChecklistSection: React.FC<{ category: string; items: ChecklistItem[]; onToggle: (cat: string, idx: number) => void; }> = ({ category, items, onToggle }) => (
  <div className="mb-6">
    <h3 className="font-bold text-slate-700 mb-3 px-1">{category}</h3>
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      {items.map((item, idx) => (
        <div key={idx} onClick={() => onToggle(category, idx)} className={`flex items-center p-4 border-b last:border-0 cursor-pointer transition-colors ${item.checked ? 'bg-green-50' : 'hover:bg-slate-50'}`}>
          <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center transition-all ${item.checked ? 'border-green-500 bg-green-500' : 'border-slate-300'}`}>{item.checked && <CheckSquare size={14} className="text-white" />}</div>
          <span className={`${item.checked ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>{item.name}</span>
        </div>
      ))}
    </div>
  </div>
);

const CatchLog: React.FC<{ logs: LogEntry[]; onDelete: (id: number) => void }> = ({ logs, onDelete }) => (
  <div className="space-y-4">
    {logs.length === 0 ? (
      <div className="text-center py-10 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-300"><Trophy size={48} className="mx-auto mb-2 opacity-30" /><p>尚未有漁獲紀錄</p><p className="text-sm">點擊下方按鈕新增第一條大魚！</p></div>
    ) : (
      logs.map((log) => (
        <div key={log.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2"><span className="font-bold text-lg text-slate-800">{log.species}</span><span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">{log.weight} kg</span></div>
            <div className="text-xs text-slate-500 mt-1">{new Date(log.timestamp).toLocaleString('zh-HK', { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}</div>
            <div className="text-xs text-slate-600 mt-1">Using: {log.lure}</div>
          </div>
          <button onClick={() => onDelete(log.id)} className="text-slate-300 hover:text-red-400 p-2"><Trash2 size={18} /></button>
        </div>
      ))
    )}
  </div>
);

const StrategyGuide: React.FC = () => (
  <div className="space-y-4">
    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-5 rounded-xl shadow-md">
      <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Sun size={20} /> 馬爾代夫 2月</h3>
      <p className="text-sm opacity-90 mb-4">旱季，東北季候風。風浪通常平靜，適合前往外海尋找大型 GT 和狗牙吞拿。</p>
      <div className="grid grid-cols-2 gap-2 text-xs bg-white/10 p-2 rounded"><div className="flex items-center gap-1"><Droplet size={14}/> 水色: 極清 (Gin Clear)</div><div className="flex items-center gap-1"><Wind size={14}/> 適合: Topwater / Jigging</div></div>
    </div>
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2"><Settings size={18} className="text-orange-500"/> 必備線結提醒 (Knots)</h4>
      <ul className="text-sm space-y-3 text-slate-600">
        <li className="flex gap-2"><span className="font-bold text-orange-600 min-w-[60px]">GT 拋投:</span><span>PE 接前導用 <b>FG Knot</b>。<br/>前導接實心環務必用 <b>TN Knot</b> 或 <b>Imomushi (芋蟲結)</b>。絕對不可用普通結。</span></li>
        <li className="flex gap-2"><span className="font-bold text-blue-600 min-w-[60px]">鐵板:</span><span>主線接前導用 FG Knot。前導連接實心環可用 TN Knot 或強力 Palomar Knot。</span></li>
      </ul>
    </div>
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <h4 className="font-bold text-slate-800 mb-2">鐵板顏色策略</h4>
      <div className="grid grid-cols-1 gap-2 text-sm">
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-slate-300 border"></div><span><b>斑馬夜光 (Zebra Glow):</b> 深場萬用，MOZ 主力。</span></div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-gradient-to-r from-slate-200 to-slate-400 border"></div><span><b>全銀/藍銀 (Full Silver):</b> Ikari 快抽，針對狗牙。</span></div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded bg-gradient-to-r from-yellow-400 to-red-500 border"></div><span><b>紅金/綠金 (Red Gold):</b> 底層石斑、紅槽。</span></div>
      </div>
    </div>
  </div>
);

// --- Main App ---
export default function MaldivesFishingApp() {
  const [activeTab, setActiveTab] = useState('gear');
  const [checklist, setChecklist] = useState<ChecklistCategory[]>(INITIAL_CHECKLIST);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [showAddLog, setShowAddLog] = useState(false);
  const [newLog, setNewLog] = useState({ species: '', weight: '', lure: '' });

  const toggleCheckitem = (categoryName: string, itemIdx: number) => {
    const newList = checklist.map(cat => {
      if (cat.category === categoryName) {
        const newItems = [...cat.items];
        newItems[itemIdx].checked = !newItems[itemIdx].checked;
        return { ...cat, items: newItems };
      } return cat;
    }); setChecklist(newList);
  };

  const handleAddLog = () => {
    if (!newLog.species || !newLog.weight) return;
    const entry: LogEntry = { id: Date.now(), timestamp: new Date(), ...newLog };
    setLogs([entry, ...logs]); setNewLog({ species: '', weight: '', lure: '' }); setShowAddLog(false);
  };

  const calculateProgress = () => {
    let total = 0; let checked = 0;
    checklist.forEach(cat => { cat.items.forEach(item => { total++; if (item.checked) checked++; }); });
    return Math.round((checked / total) * 100);
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <header className="bg-white border-b px-6 py-4 pt-12 flex justify-between items-center shadow-sm z-10 sticky top-0">
        <div><h1 className="text-2xl font-extrabold text-blue-900">馬爾代夫遠征</h1><p className="text-xs text-slate-500 font-medium tracking-wide">2025 FEB 07 - 11</p></div>
        <div className="bg-blue-100 p-2 rounded-full"><MapPin className="text-blue-600" size={24} /></div>
      </header>
      <main className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
        {activeTab === 'gear' && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Briefcase className="text-blue-600" /> 裝備庫 (Gear Locker)</h2>
            <p className="text-sm text-slate-500 mb-4">你已準備的 5 套終極組合。</p>
            {GEAR_SETUPS.map(setup => ( <GearCard key={setup.id} setup={setup} /> ))}
            <div className="mt-8 p-4 bg-slate-200 rounded-xl"><h3 className="font-bold text-slate-700 mb-2">後備救援 (Backups)</h3><ul className="text-sm space-y-2 text-slate-600"><li>• <b>Saltiga 8000 P:</b> Ikari 輕量替換 / Zenaq Casting 備用</li><li>• <b>Ocea Jigger LD:</b> 所有槍柄慢搖竿的第一後備</li><li>• <b>Saltiga 35:</b> 槍柄第二後備</li></ul></div>
          </div>
        )}
        {activeTab === 'list' && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold flex items-center gap-2"><CheckSquare className="text-blue-600" /> 準備清單</h2><div className="text-xs font-bold bg-slate-200 px-3 py-1 rounded-full">完成度: {calculateProgress()}%</div></div>
            <div className="w-full bg-slate-200 h-2 rounded-full mb-6 overflow-hidden"><div className="bg-green-500 h-full transition-all duration-500 ease-out" style={{ width: `${calculateProgress()}%` }}></div></div>
            {checklist.map((cat, idx) => ( <ChecklistSection key={idx} category={cat.category} items={cat.items} onToggle={toggleCheckitem} /> ))}
          </div>
        )}
        {activeTab === 'log' && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold flex items-center gap-2"><Trophy className="text-blue-600" /> 漁獲紀錄</h2><button onClick={() => setShowAddLog(true)} className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-bold flex items-center gap-1 shadow-lg active:scale-95 transition-transform"><Plus size={16} /> 新增</button></div>
            {showAddLog && (
              <div className="bg-white p-4 rounded-xl shadow-lg border border-blue-100 mb-6 animate-slide-down">
                <h3 className="font-bold mb-3 text-slate-700">紀錄新漁獲</h3>
                <div className="space-y-3">
                  <input type="text" placeholder="魚種 (例如: GT, 狗牙)" className="w-full p-3 bg-slate-50 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" value={newLog.species} onChange={e => setNewLog({...newLog, species: e.target.value})} />
                  <div className="flex gap-2"><input type="number" placeholder="重量 (kg)" className="w-1/2 p-3 bg-slate-50 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" value={newLog.weight} onChange={e => setNewLog({...newLog, weight: e.target.value})} /><input type="text" placeholder="使用的路亞/鐵板" className="w-1/2 p-3 bg-slate-50 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500" value={newLog.lure} onChange={e => setNewLog({...newLog, lure: e.target.value})} /></div>
                  <div className="flex gap-2 mt-2"><button onClick={handleAddLog} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold">儲存紀錄</button><button onClick={() => setShowAddLog(false)} className="px-4 py-3 bg-slate-100 text-slate-600 rounded-lg font-bold">取消</button></div>
                </div>
              </div>
            )}
            <CatchLog logs={logs} onDelete={(id) => setLogs(logs.filter(l => l.id !== id))} />
          </div>
        )}
        {activeTab === 'info' && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><BookOpen className="text-blue-600" /> 策略指南</h2>
            <StrategyGuide />
            <div className="mt-8 text-center"><div className="inline-block p-4 bg-white rounded-xl shadow-sm border border-slate-100"><p className="font-bold text-slate-800 text-lg">緊急聯絡</p><p className="text-slate-500 text-sm mt-1">請確保隨身攜帶衛星電話或船長聯絡方式</p></div></div>
          </div>
        )}
      </main>
      <nav className="bg-white border-t px-6 py-2 flex justify-between items-center text-xs font-medium text-slate-500 fixed bottom-0 w-full max-w-md z-20 pb-safe">
        <button onClick={() => setActiveTab('gear')} className={`flex flex-col items-center gap-1 p-2 transition-colors ${activeTab === 'gear' ? 'text-blue-600' : 'hover:text-slate-800'}`}><Briefcase size={24} strokeWidth={activeTab === 'gear' ? 2.5 : 2} /> 裝備</button>
        <button onClick={() => setActiveTab('list')} className={`flex flex-col items-center gap-1 p-2 transition-colors ${activeTab === 'list' ? 'text-blue-600' : 'hover:text-slate-800'}`}><CheckSquare size={24} strokeWidth={activeTab === 'list' ? 2.5 : 2} /> 清單</button>
        <button onClick={() => setActiveTab('log')} className={`flex flex-col items-center gap-1 p-2 transition-colors ${activeTab === 'log' ? 'text-blue-600' : 'hover:text-slate-800'}`}><Trophy size={24} strokeWidth={activeTab === 'log' ? 2.5 : 2} /> 紀錄</button>
        <button onClick={() => setActiveTab('info')} className={`flex flex-col items-center gap-1 p-2 transition-colors ${activeTab === 'info' ? 'text-blue-600' : 'hover:text-slate-800'}`}><BookOpen size={24} strokeWidth={activeTab === 'info' ? 2.5 : 2} /> 指南</button>
      </nav>
      <style>{`.pb-safe { padding-bottom: env(safe-area-inset-bottom); } .scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; } @keyframes fade-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } } .animate-fade-in { animation: fade-in 0.3s ease-out forwards; } @keyframes slide-down { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } } .animate-slide-down { animation: slide-down 0.2s ease-out forwards; }`}</style>
    </div>
  );
}