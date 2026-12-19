import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { AdventureLevel, AdventureSet } from '../services/examAdventure/types';
import {
  islandsToReward, levelQuestions, loadProgress, nextLevel, recordCatch, recordLevelResult, runawayQuestions, saveProgress,
} from '../services/examAdventure/progress';
import { GACHA_COST, getUserData, saveUserData } from '../services/gamification';
import ExamAdventurePlay from './ExamAdventurePlay';

// 大考冒險地圖：複習表依主題分成幾個島，每島幾關（一關約 5 分鐘）。
// 答錯的字變成「逃跑的怪獸」，可以回來抓；每個島第一次全破送一張扭蛋券（500 金幣＋下一抽保證新怪獸）。
interface Props {
  adventure: AdventureSet;
  label: string;    // e.g. "12/30 大考複習"
  daysLeft: number;
  onClose: () => void;
  onOpenGacha: () => void;
}

type Playing = { kind: 'level'; level: AdventureLevel; islandTitle: string } | { kind: 'catch' } | null;

export const ExamAdventure: React.FC<Props> = ({ adventure, label, daysLeft, onClose, onOpenGacha }) => {
  const [progress, setProgress] = useState(() => loadProgress(adventure.setId));
  const [playing, setPlaying] = useState<Playing>(null);
  const [tickets, setTickets] = useState<string[]>([]); // islands just rewarded, shown once

  const save = (p: typeof progress) => {
    saveProgress(adventure.setId, p);
    setProgress(p);
  };

  const giveTickets = (p: typeof progress) => {
    const due = islandsToReward(adventure, p);
    if (!due.length) return p;
    const data = getUserData();
    data.coins += GACHA_COST * due.length;
    data.guaranteeNew = true;
    saveUserData(data);
    setTickets(due.map((i) => `${i.emoji} ${i.title}`));
    return { ...p, islandRewarded: [...p.islandRewarded, ...due.map((i) => i.id)] };
  };

  if (playing?.kind === 'level') {
    const plays = progress.levels[playing.level.id]?.plays ?? 0;
    const { box, choices } = levelQuestions(playing.level, plays);
    const n = Number(playing.level.id.split('-').pop());
    return (
      <ExamAdventurePlay
        key={`${playing.level.id}-${plays}`}
        title={`${playing.islandTitle} 第 ${n} 關`}
        box={box}
        choices={choices}
        onExit={() => setPlaying(null)}
        onFinish={(r) => {
          save(giveTickets(recordLevelResult(progress, { levelId: playing.level.id, firstTryWrong: r.firstTryWrong, firstTryCorrect: r.firstTryCorrect })));
          setPlaying(null);
        }}
      />
    );
  }
  if (playing?.kind === 'catch') {
    return (
      <ExamAdventurePlay
        title="抓回逃跑的怪獸"
        box={null}
        choices={runawayQuestions(adventure, progress)}
        isCatch
        onExit={() => setPlaying(null)}
        onFinish={(r) => {
          save(recordCatch(progress, r.firstTryCorrect));
          setPlaying(null);
        }}
      />
    );
  }

  const next = nextLevel(adventure, progress);
  const nextIsland = next ? adventure.islands.find((i) => i.levels.includes(next))! : null;
  const allLevels = adventure.islands.flatMap((i) => i.levels);
  const cleared = allLevels.filter((l) => progress.levels[l.id]?.bestStars).length;

  return (
    <div className="max-w-4xl mx-auto p-5 md:p-10 pb-24 animate-fade-in">
      <button onClick={onClose} className="flex items-center gap-2 text-slate-400 font-bold hover:text-slate-600 mb-4">
        <ChevronLeft size={18} /> 返回主畫面
      </button>

      <div className="bg-gradient-to-br from-rose-500 to-orange-500 rounded-[2rem] p-6 text-white shadow-xl mb-6">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h1 className="text-3xl font-black">🗺️ 大考冒險</h1>
          <span className="bg-white/20 px-3 py-1.5 rounded-full text-sm font-bold">
            {label} · {daysLeft >= 0 ? `還有 ${daysLeft} 天` : '已結束'}
          </span>
        </div>
        <div className="mt-4 h-3 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white" style={{ width: `${(cleared / allLevels.length) * 100}%` }} />
        </div>
        <p className="mt-2 text-sm font-bold text-rose-50">
          已過 {cleared} / {allLevels.length} 關 · 每個島全破送一張扭蛋券 🎟️
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {next && nextIsland && (
            <button
              onClick={() => setPlaying({ kind: 'level', level: next, islandTitle: nextIsland.title })}
              className="bg-white text-rose-600 font-black text-xl px-6 py-3 rounded-2xl shadow-lg hover:scale-[1.02] transition"
            >
              ▶ 下一關：{nextIsland.emoji} {nextIsland.title} 第 {Number(next.id.split('-').pop())} 關
            </button>
          )}
          {progress.runaway.length > 0 && (
            <button
              onClick={() => setPlaying({ kind: 'catch' })}
              className="bg-amber-300 text-amber-900 font-black text-xl px-6 py-3 rounded-2xl shadow-lg hover:scale-[1.02] transition"
            >
              👾 抓回逃跑的怪獸（{progress.runaway.length}）
            </button>
          )}
        </div>
      </div>

      {tickets.length > 0 && (
        <div className="bg-amber-50 border-4 border-amber-300 rounded-[2rem] p-6 mb-6 text-center">
          <div className="text-5xl mb-2">🎟️</div>
          <h2 className="text-2xl font-black text-amber-700 mb-1">獲得扭蛋券！</h2>
          <p className="font-bold text-amber-600 mb-4">{tickets.join('、')} 全破！送你 {GACHA_COST * tickets.length} 金幣，下一抽保證是新怪獸！</p>
          <div className="flex justify-center gap-3">
            <button onClick={onOpenGacha} className="bg-amber-500 text-white font-black px-6 py-3 rounded-2xl shadow">
              去扭蛋
            </button>
            <button onClick={() => setTickets([])} className="bg-white text-amber-600 font-black px-6 py-3 rounded-2xl border border-amber-200">
              等一下再抽
            </button>
          </div>
        </div>
      )}

      <div className="space-y-5">
        {adventure.islands.map((isl) => {
          const done = isl.levels.filter((l) => progress.levels[l.id]?.bestStars).length;
          const allDone = done === isl.levels.length;
          return (
            <div key={isl.id} className={`rounded-[2rem] p-5 border-2 ${allDone ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-slate-100'}`}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-2xl font-black text-slate-700">
                  {isl.emoji} {isl.title}
                </h2>
                <span className="text-sm font-bold text-slate-400">
                  {allDone ? '🎉 全破' : `${done} / ${isl.levels.length} 關`}
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {isl.levels.map((l, i) => {
                  const rec = progress.levels[l.id];
                  const isNext = next?.id === l.id;
                  return (
                    <button
                      key={l.id}
                      onClick={() => setPlaying({ kind: 'level', level: l, islandTitle: isl.title })}
                      className={`rounded-2xl p-3 border-b-4 font-black transition hover:scale-105 ${
                        rec?.bestStars
                          ? 'bg-amber-100 border-amber-300 text-amber-700'
                          : isNext
                            ? 'bg-rose-500 border-rose-700 text-white animate-pulse'
                            : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}
                    >
                      <div className="text-lg">第 {i + 1} 關</div>
                      <div className="text-sm">{rec?.bestStars ? '⭐'.repeat(rec.bestStars) : `${l.wordIds.length} 字`}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExamAdventure;
