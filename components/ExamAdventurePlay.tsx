import React, { useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { X } from 'lucide-react';
import type { AdventureBox, AdventureQuestion } from '../services/examAdventure/types';
import { COINS_PER_CORRECT, LEVEL_CLEAR_COINS } from '../services/examAdventure/progress';
import { awardCoins } from '../services/gamification';
import { logAnswer, makeWordKey } from '../services/answerLog';
import { playAudio } from '../services/audioPlayer';
import { MONSTER_DATA } from '../services/monsterData';

// 大考冒險：一關（或「抓回逃跑怪獸」）的遊玩畫面。
// 順序：字框填空 → 句子選擇題 → Boss 戰（第一次答錯的題再出一次，答對才過關）→ 結算。
interface Props {
  title: string;
  box: AdventureBox | null;
  choices: AdventureQuestion[];
  isCatch?: boolean; // the runaway round: no Boss, no clear bonus
  onFinish: (r: { firstTryWrong: number[]; firstTryCorrect: number[]; coins: number }) => void;
  onExit: () => void;
}

type Step = { q: AdventureQuestion; boss: boolean };

const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const Sentence: React.FC<{ stem: string; fill?: string | null; tone?: 'ok' | 'bad' }> = ({ stem, fill, tone }) => {
  const [a, b] = stem.split('___');
  const color = tone === 'ok' ? 'text-emerald-600 border-emerald-400' : tone === 'bad' ? 'text-rose-500 border-rose-400' : 'text-transparent border-slate-400';
  return (
    <p className="text-2xl md:text-3xl font-bold text-slate-700 leading-relaxed">
      {a}
      <span className={`inline-block min-w-[5rem] border-b-4 mx-1 px-1 text-center ${color}`}>{fill || '?'}</span>
      {b}
    </p>
  );
};

export const ExamAdventurePlay: React.FC<Props> = ({ title, box, choices, isCatch, onFinish, onExit }) => {
  const [steps, setSteps] = useState<Step[]>(() => [
    ...(box ? shuffle(box.items) : []).map((q) => ({ q, boss: false })),
    ...shuffle(choices).map((q) => ({ q, boss: false })),
  ]);
  const total = useRef(steps.length).current;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [usedBank, setUsedBank] = useState<string[]>([]);
  const [phase, setPhase] = useState<'intro' | 'play' | 'bossIntro' | 'done'>('intro');
  const wrong = useRef(new Set<number>());
  const right = useRef(new Set<number>());
  const coins = useRef(0);
  const shownAt = useRef(Date.now());
  const busy = useRef(false);
  const [monster] = useState(() => {
    const pool = Object.values(MONSTER_DATA).filter((m) => m.isLegendary);
    return pool[Math.floor(Math.random() * pool.length)];
  });

  const step = steps[idx];
  const options = useMemo(() => {
    if (!step) return [];
    if (step.q.kind === 'box' && box && !step.boss) return box.bank;
    return shuffle(step.q.options ?? [step.q.answer]);
  }, [step, box]);

  const finishAll = () => {
    if (!isCatch) {
      awardCoins(LEVEL_CLEAR_COINS);
      coins.current += LEVEL_CLEAR_COINS;
    }
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    setPhase('done');
  };

  const advance = (list: Step[]) => {
    setPicked(null);
    if (idx + 1 < list.length) {
      // entering the Boss part (retries) gets its own short intro
      if (!list[idx].boss && list[idx + 1].boss) setPhase('bossIntro');
      setIdx(idx + 1);
      shownAt.current = Date.now();
    } else {
      finishAll();
    }
    busy.current = false;
  };

  const pick = (opt: string) => {
    if (!step || busy.current || picked) return;
    if (step.q.kind === 'box' && !step.boss && usedBank.includes(opt)) return;
    busy.current = true;
    const correct = opt.toLowerCase() === step.q.answer.toLowerCase();
    setPicked(opt);
    logAnswer({ wordId: makeWordKey('server', step.q.wordId), gameType: 'sentence_cloze', correct, responseMs: Date.now() - shownAt.current });
    let list = steps;
    if (!step.boss) {
      if (correct) {
        right.current.add(step.q.wordId);
        awardCoins(COINS_PER_CORRECT);
        coins.current += COINS_PER_CORRECT;
      } else {
        wrong.current.add(step.q.wordId);
      }
    }
    if (step.q.kind === 'box' && !step.boss) setUsedBank((u) => [...u, step.q.answer]);
    if (!correct && !isCatch) {
      // ask it again in the Boss part, as a choice question when it came from the word box
      const retry: AdventureQuestion =
        step.q.kind === 'box' ? choices.find((c) => c.wordId === step.q.wordId) ?? step.q : step.q;
      list = [...steps, { q: retry, boss: true }];
      setSteps(list);
    }
    if (correct) void playAudio(`audio/word_${step.q.wordId}.mp3`);
    setTimeout(() => advance(list), correct ? 900 : 1900);
  };

  if (phase === 'intro' || phase === 'bossIntro') {
    const boss = phase === 'bossIntro';
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-indigo-50 to-white">
        <img src={monster.image} style={{ filter: monster.filter }} className="w-40 h-40 object-contain mb-4" alt="" />
        <h1 className="text-3xl font-black text-indigo-700 mb-2">{boss ? `Boss 戰！${monster.name}出現了` : title}</h1>
        <p className="text-lg font-bold text-slate-500 mb-8">
          {boss ? '剛剛答錯的題目再來一次，全部答對就過關！' : isCatch ? '把逃跑的怪獸抓回來：答對就抓到！' : `共 ${total} 題，大約 5 分鐘。第一次就答對，每題 ${COINS_PER_CORRECT} 金幣！`}
        </p>
        <button
          onClick={() => {
            shownAt.current = Date.now();
            setPhase('play');
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-2xl font-black px-12 py-4 rounded-[2rem] shadow-xl"
        >
          {boss ? '開打！' : '出發！'}
        </button>
        {!boss && (
          <button onClick={onExit} className="mt-6 text-slate-400 font-bold">
            回地圖
          </button>
        )}
      </div>
    );
  }

  if (phase === 'done') {
    const nWrong = wrong.current.size;
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-amber-50 to-white">
        <img src={monster.image} style={{ filter: monster.filter }} className="w-40 h-40 object-contain mb-4" alt="" />
        <h1 className="text-3xl font-black text-amber-600 mb-2">{isCatch ? '抓怪獸結束！' : '過關！'}</h1>
        {!isCatch && <div className="text-5xl mb-3">{'⭐'.repeat(nWrong === 0 ? 3 : nWrong <= 2 ? 2 : 1)}</div>}
        <p className="text-xl font-black text-slate-600 mb-1">獲得 {coins.current} 金幣 🪙</p>
        <p className="text-slate-500 font-bold mb-8">
          {isCatch
            ? `抓回 ${right.current.size} 隻${nWrong ? `，還有 ${nWrong} 隻跑掉了` : ''}`
            : nWrong
              ? `有 ${nWrong} 個字變成逃跑的怪獸，記得回地圖把牠們抓回來！`
              : '全部第一次就答對，太厲害了！'}
        </p>
        <button
          onClick={() => onFinish({ firstTryWrong: [...wrong.current], firstTryCorrect: [...right.current], coins: coins.current })}
          className="bg-amber-500 hover:bg-amber-600 text-white text-2xl font-black px-12 py-4 rounded-[2rem] shadow-xl"
        >
          回地圖
        </button>
      </div>
    );
  }

  if (!step) return null;
  const isBox = step.q.kind === 'box' && !step.boss;
  const correctNow = picked != null && picked.toLowerCase() === step.q.answer.toLowerCase();
  return (
    <div className="min-h-[100dvh] flex flex-col p-4 md:p-8 bg-gradient-to-b from-sky-50 to-white">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onExit} className="p-2 rounded-full bg-white shadow text-slate-400" aria-label="離開">
          <X size={22} />
        </button>
        <div className="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-400 transition-all" style={{ width: `${(Math.min(idx, steps.length) / steps.length) * 100}%` }} />
        </div>
        <span className="font-black text-slate-500 text-sm">
          {step.boss ? '👹 Boss' : `${idx + 1} / ${total}`}
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-3xl w-full mx-auto">
        <div className="text-sm font-black text-indigo-400 mb-3">
          {isBox ? '📦 從字框選一個字填進去' : step.q.kind === 'prep' ? '🔗 選對的介系詞' : '✏️ 選一個放進句子'}
        </div>
        <div className="bg-white rounded-[2rem] shadow-lg p-6 md:p-10 w-full mb-8 text-center">
          <Sentence stem={step.q.stem} fill={picked ? (correctNow ? picked : step.q.answer) : null} tone={picked ? (correctNow ? 'ok' : 'bad') : undefined} />
          {picked && !correctNow && <p className="mt-4 text-rose-500 font-bold">你選了「{picked}」，答案是「{step.q.answer}」</p>}
        </div>

        <div className={`grid gap-3 w-full ${isBox ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-3'}`}>
          {options.map((o) => {
            const used = isBox && usedBank.includes(o) && o !== picked;
            const isPicked = picked === o;
            const isAnswer = picked != null && o.toLowerCase() === step.q.answer.toLowerCase();
            const cls = isAnswer
              ? 'bg-emerald-500 text-white border-emerald-600'
              : isPicked
                ? 'bg-rose-500 text-white border-rose-600'
                : used
                  ? 'bg-slate-100 text-slate-300 border-slate-200 line-through'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300';
            return (
              <button
                key={o}
                disabled={used || picked != null}
                onClick={() => pick(o)}
                className={`border-b-4 border-2 rounded-2xl py-4 px-3 text-xl md:text-2xl font-black shadow-sm transition ${cls}`}
              >
                {o}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ExamAdventurePlay;
