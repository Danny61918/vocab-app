import React, { useRef, useState } from 'react';
import { ChevronLeft, Download, Upload } from 'lucide-react';
import { applyBackup, backupFileName, buildBackup, parseBackup, BackupFile } from '../services/progressBackup';
import { pushToCloud } from '../services/cloudSync';

// 家長工具：匯出／匯入女兒的學習進度。搬到新網址（或換平板）時用。
interface Props {
  onBack: () => void;
}

const ProgressBackupPanel: React.FC<Props> = ({ onBack }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<BackupFile | null>(null);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  const doExport = () => {
    const backup = buildBackup();
    const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = backupFileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setMsg({ ok: true, text: `已匯出 ${Object.keys(backup.data).length} 項進度資料，檔案在「下載」資料夾。` });
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      setPending(parseBackup(await f.text()));
      setMsg(null);
    } catch (err) {
      setPending(null);
      setMsg({ ok: false, text: err instanceof Error ? err.message : '匯入失敗' });
    }
  };

  const confirmImport = async () => {
    if (!pending) return;
    setBusy(true);
    const n = applyBackup(pending);
    await pushToCloud(); // 讓這個網址的雲端備份也拿到匯入的資料
    setMsg({ ok: true, text: `已匯入 ${n} 項進度資料，正在重新載入…` });
    setTimeout(() => window.location.reload(), 800);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-10 animate-fade-in pb-20">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-bold hover:text-slate-600 mb-6">
        <ChevronLeft size={18} /> 返回家長工具
      </button>
      <h1 className="text-3xl font-black text-slate-800 mb-2">進度備份</h1>
      <p className="text-slate-500 font-bold mb-6">搬到新網址或換平板時，用這個把女兒的進度帶過去。</p>

      <div className="bg-white border-2 border-slate-100 rounded-[1.5rem] p-5 mb-4">
        <div className="font-black text-slate-800 mb-1">① 匯出（在舊網址做）</div>
        <p className="text-sm text-slate-400 font-bold mb-3">把單字熟練度、金幣、怪獸、錯題練習進度等全部存成一個檔案。</p>
        <button onClick={doExport} className="flex items-center gap-2 bg-blue-600 text-white font-black px-4 py-2 rounded-xl hover:bg-blue-700">
          <Download size={18} /> 匯出進度檔
        </button>
      </div>

      <div className="bg-white border-2 border-slate-100 rounded-[1.5rem] p-5 mb-4">
        <div className="font-black text-slate-800 mb-1">② 匯入（在新網址做）</div>
        <p className="text-sm text-slate-400 font-bold mb-3">選擇剛才匯出的檔案。匯入會<span className="text-rose-600">取代</span>這個網址目前的所有進度。</p>
        <input ref={fileRef} type="file" accept="application/json,.json" onChange={onFile} className="hidden" />
        <button onClick={() => fileRef.current?.click()} className="flex items-center gap-2 bg-amber-500 text-white font-black px-4 py-2 rounded-xl hover:bg-amber-600">
          <Upload size={18} /> 選擇進度檔
        </button>
      </div>

      {pending && (
        <div className="bg-rose-50 border-2 border-rose-200 rounded-[1.5rem] p-5 mb-4" role="alertdialog">
          <div className="font-black text-rose-700 mb-1">確定要匯入嗎？</div>
          <p className="text-sm text-rose-600 font-bold mb-3">
            檔案內有 {Object.keys(pending.data).length} 項進度資料
            {pending.exportedAt ? `（匯出時間：${new Date(pending.exportedAt).toLocaleString()}）` : ''}。
            匯入後，這個網址目前的進度會被取代，無法復原。
          </p>
          <div className="flex gap-3">
            <button disabled={busy} onClick={confirmImport} className="bg-rose-600 text-white font-black px-4 py-2 rounded-xl hover:bg-rose-700 disabled:opacity-50">確定匯入</button>
            <button disabled={busy} onClick={() => setPending(null)} className="bg-white text-slate-600 font-black px-4 py-2 rounded-xl border-2 border-slate-200">取消</button>
          </div>
        </div>
      )}

      {msg && (
        <p role="status" className={`font-bold ${msg.ok ? 'text-emerald-600' : 'text-rose-600'}`}>{msg.text}</p>
      )}
    </div>
  );
};

export default ProgressBackupPanel;
