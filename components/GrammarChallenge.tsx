import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GrammarCategory, GrammarQuestion, GameMode, GameType, TestResult } from '../types';
import { GRAMMAR_QUESTIONS, GRAMMAR_BOSS_MAP } from '../services/grammarData';
import { pickBattleQuestions } from '../services/grammarQueue';
import { MONSTER_DATA } from '../services/monsterData';
import { saveResult } from '../services/storage';
import { awardCoins, BOSS_WIN_COINS, BOSS_DAYS_REQUIRED, ELITE_DAYS_REQUIRED, ELITE_VISIT_BONUS_COINS, bossDaysWon, getUserData, recordBossWin, recordEliteWin, shinyIdFor } from '../services/gamification';
import { ELITE_BOSS_HP, ELITE_HEARTS, hasElite, pickEliteQuestions, todaysVisitCategory } from '../services/grammarElite';
import { logAnswer, makeWordKey } from '../services/answerLog';
import { recordGrammarAnswer, shortReminder } from '../services/grammarStuck';
import { XCircle, ArrowRight, Home, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import LessonView from './LessonView';
import { getTopicReviewChapter } from '../services/topicReview';
import { ChapterLesson } from '../services/topicReview/types';

interface Props {
  onExit: () => void;
}

const CATEGORY_LABELS: Record<GrammarCategory, string> = {
  [GrammarCategory.PREPOSITION_TIME]: '時間介系詞',
  [GrammarCategory.PREPOSITION_PLACE]: '地方介系詞',
  [GrammarCategory.TENSE_PRESENT_SIMPLE]: '現在簡單式',
  [GrammarCategory.TENSE_PRESENT_CONTINUOUS]: '現在進行式',
  [GrammarCategory.POSSESSIVE]: '所有格',
  [GrammarCategory.THERE_BE_SOME_ANY]: 'There is/are, Some/Any',
  [GrammarCategory.FREQUENCY_ADVERB]: '頻率副詞',
};

// Boss categories that have a 文法教學 chapter (services/topicReview/data/grammar-*.ts).
const LESSON_CHAPTER: Partial<Record<GrammarCategory, string>> = {
  [GrammarCategory.TENSE_PRESENT_SIMPLE]: 'grammar-present-simple',
  [GrammarCategory.TENSE_PRESENT_CONTINUOUS]: 'grammar-present-continuous',
  [GrammarCategory.POSSESSIVE]: 'grammar-possessive',
};

const speakEnglish = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }
};

const GrammarChallenge: React.FC<Props> = ({ onExit }) => {
  const [lesson, setLesson] = useState<ChapterLesson | null>(null);
  const [phase, setPhase] = useState<'select' | 'battle' | 'victory' | 'defeat'>('select');
  const [selectedCategory, setSelectedCategory] = useState<GrammarCategory | null>(null);
  const [bossId, setBossId] = useState<number | null>(null);
  const [bossProgress, setBossProgress] = useState<{ days: number; required: number; owned: boolean; newlyUnlocked: boolean; firstToday?: boolean } | null>(null);
  // Elite (閃光) revisit battle: harder questions, fewer hearts, earns the shiny version of an owned boss.
  const [isElite, setIsElite] = useState(false);
  const [maxBossHp, setMaxBossHp] = useState(15);
  const [maxHearts, setMaxHearts] = useState(3);
  const [visitBonus, setVisitBonus] = useState(false);
  
  // Battle states
  const [questions, setQuestions] = useState<GrammarQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  
  const [bossHp, setBossHp] = useState(15);
  const [playerHp, setPlayerHp] = useState(3);
  
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [showRule, setShowRule] = useState(false);
  const [stuck, setStuck] = useState(false); // second wrong answer on the same rule: show the full explanation and offer the lesson
  const [showMore, setShowMore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  // Session-wide counters for saveResult()/analytics, plus HP mirrors used to
  // decide victory/defeat in nextQuestion(). All plain refs (not state): the
  // old code tried to guess the "next" HP from the bossHp/playerHp *state*
  // closure captured inside nextQuestion, but that closure's staleness is
  // inconsistent between the two paths that call it — the correct-answer path
  // schedules nextQuestion via setTimeout *before* the HP state update commits
  // (so its closure is pre-decrement, and "- 1" lands correctly), while the
  // wrong-answer path calls nextQuestion directly from a button rendered
  // *after* the HP update already committed (so its closure is already
  // post-decrement, and subtracting 1 again double-counts the hit). In
  // practice that made the battle end in defeat after only 2 wrong answers
  // instead of the advertised 3. Refs updated at the same instant as the
  // setState call sidestep the whole closure-timing question.
  const correctCountRef = useRef(0);
  const wrongCountRef = useRef(0);
  const questionShownAtRef = useRef<number>(Date.now());
  const bossHpRef = useRef(15);
  const playerHpRef = useRef(3);

  const startBattle = (category: GrammarCategory, elite = false) => {
    setSelectedCategory(category);
    setBossId(GRAMMAR_BOSS_MAP[category]);
    setIsElite(elite);
    setVisitBonus(false);
    const hp = elite ? ELITE_BOSS_HP : 15;
    const hearts = elite ? ELITE_HEARTS : 3;
    setMaxBossHp(hp);
    setMaxHearts(hearts);

    // Get all questions matching category
    const categoryQuestions = GRAMMAR_QUESTIONS.filter(q => q.category === category);

    // Distinct questions; what was seen is remembered so repeated battles don't
    // repeat until the category's pool is used up. A battle ends after at most
    // 17 answers (15 hits to win; 3 hearts to lose = 15 + 2 misses or 14 + 3
    // misses), so queue exactly that many: extra unplayed questions would be
    // counted as "seen" and burn through the pool.
    const battleQueue = elite ? pickEliteQuestions(category) : pickBattleQuestions(category, categoryQuestions, 17);

    setQuestions(battleQueue);
    setCurrentQIndex(0);
    setBossHp(hp);
    setPlayerHp(hearts);
    bossHpRef.current = hp;
    playerHpRef.current = hearts;
    correctCountRef.current = 0;
    wrongCountRef.current = 0;
    questionShownAtRef.current = Date.now();
    setPhase('battle');
  };

  // Record this battle into the same history/streak/achievement/coin pipeline
  // every other game mode uses — this mode never called it before, so playing
  // it earned no coins, didn't count toward the daily streak, and never showed
  // up in 學習分析. No per-word ids exist for grammar questions, so correctIds/
  // wrongIds are left empty (same convention DailyChallenge's non-vocab phases use).
  const finishGrammarSession = () => {
    const correctCount = correctCountRef.current;
    const wrongCount = wrongCountRef.current;
    const result: TestResult = {
      timestamp: Date.now(),
      totalQuestions: correctCount + wrongCount,
      correctCount,
      score: correctCount * 10,
      mode: GameMode.CHALLENGE,
      type: GameType.GRAMMAR,
      correctIds: [],
      wrongIds: [],
      playerName: 'Anonymous',
    };
    saveResult(result);
  };

  const handleAnswer = (option: string) => {
    const currentQuestion = questions[currentQIndex];
    if (!currentQuestion || lastAnswerCorrect !== null) return;

    setSelectedAnswer(option);
    const isCorrect = option === currentQuestion.correctAnswer;
    setLastAnswerCorrect(isCorrect);

    logAnswer({
      wordId: makeWordKey('grammar', currentQuestion.id),
      gameType: 'grammar',
      correct: isCorrect,
      responseMs: Date.now() - questionShownAtRef.current,
    });

    const isStuck = recordGrammarAnswer(currentQuestion.ruleKey ?? `cat:${currentQuestion.category}`, isCorrect);

    if (isCorrect) {
      correctCountRef.current += 1;
      bossHpRef.current -= 1;
      setBossHp(bossHpRef.current);
      setTimeout(() => {
        nextQuestion(true);
      }, 700);
    } else {
      wrongCountRef.current += 1;
      playerHpRef.current -= 1;
      setPlayerHp(playerHpRef.current);
      setStuck(isStuck);
      setShowMore(isStuck);
      setShowRule(true);
    }
  };

  const nextQuestion = (wasCorrect: boolean) => {
    setLastAnswerCorrect(null);
    setShowRule(false);
    setStuck(false);
    setShowMore(false);
    setSelectedAnswer(null);
    setCurrentQIndex(prev => prev + 1);
    questionShownAtRef.current = Date.now();

    const finalBossHp = bossHpRef.current;
    const finalPlayerHp = playerHpRef.current;

    if (wasCorrect && finalBossHp <= 0) {
       if (bossId && isElite) {
         const res = recordEliteWin(bossId);
         setBossProgress(res);
         const designated = selectedCategory !== null && todaysVisitCategory((id) => !!getUserData().ownedMonsters[id]) === selectedCategory;
         const bonus = designated && res.firstToday;
         setVisitBonus(bonus);
         awardCoins(BOSS_WIN_COINS + (bonus ? ELITE_VISIT_BONUS_COINS : 0));
       } else {
         if (bossId) setBossProgress(recordBossWin(bossId));
         awardCoins(BOSS_WIN_COINS);
       }
       setPhase('victory');
       confetti({ particleCount: 200, zIndex: 9999 });
       finishGrammarSession();
    } else if (!wasCorrect && finalPlayerHp <= 0) {
       setPhase('defeat');
       finishGrammarSession();
    }
  };

  if (lesson) {
    return <LessonView lesson={lesson} speak={speakEnglish} onExit={() => setLesson(null)} onDone={() => setLesson(null)} />;
  }

  if (phase === 'select') {
    return (
      <div className="flex flex-col items-center min-h-[80vh] p-4 text-center relative w-full max-w-5xl mx-auto">
        <button 
          onClick={onExit}
          className="absolute top-4 left-4 bg-slate-200 text-slate-700 text-2xl font-bold py-3 px-6 rounded-2xl shadow-sm"
        >⬅️ 回大廳</button>
        <h1 className="text-5xl font-black text-rose-600 mb-4 mt-8 drop-shadow-md">⚔️ 文法大頭目討伐戰</h1>
        <p className="text-xl text-slate-500 mb-8 font-bold">選擇你要討伐的魔王，答對 15 題打倒魔王，在 {BOSS_DAYS_REQUIRED} 個不同的日子打贏牠，就能收服回家！<br/>(注意：被打掉 3 顆愛心就輸囉)<br/>不確定規則？點卡片上的「📖 先看教學」。<br/>收服之後，還有更難的「⭐ 閃光挑戰」：在 {ELITE_DAYS_REQUIRED} 個不同的日子打贏，就能得到閃光版！</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-4">
          {Object.entries(GRAMMAR_BOSS_MAP).map(([category, mId]) => {
            const monster = MONSTER_DATA[mId];
            const owned = !!getUserData().ownedMonsters[mId];
            const days = Math.min(bossDaysWon(mId), BOSS_DAYS_REQUIRED);
            const cat = category as GrammarCategory;
            const eliteOn = hasElite(cat);
            const shiny = MONSTER_DATA[shinyIdFor(mId)];
            const shinyOwned = !!shiny && !!getUserData().ownedMonsters[shinyIdFor(mId)];
            const shinyDays = Math.min(bossDaysWon(shinyIdFor(mId)), ELITE_DAYS_REQUIRED);
            const visitToday = eliteOn && owned && todaysVisitCategory((id) => !!getUserData().ownedMonsters[id]) === cat;
            return (
              <div key={category} onClick={() => startBattle(category as GrammarCategory)} className="bg-white rounded-[3rem] p-6 border-b-8 border-rose-300 shadow-xl cursor-pointer hover:bg-rose-50 hover:scale-[1.03] transition-all flex flex-col items-center border-4">
                 <div className="w-32 h-32 mb-6">
                   <img src={monster.image} style={{filter: monster.filter}} className="w-full h-full object-contain drop-shadow-lg" />
                 </div>
                 <h2 className="text-2xl font-black text-rose-800 mb-3">{monster.name}</h2>
                 <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-xl font-bold text-sm">
                    {CATEGORY_LABELS[category as GrammarCategory]}
                 </span>
                 <span className={`mt-3 px-3 py-1 rounded-xl font-black text-sm ${owned ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {owned ? '✅ 已收服' : `收服進度 ${days} / ${BOSS_DAYS_REQUIRED} 天`}
                 </span>
                 {LESSON_CHAPTER[cat] && getTopicReviewChapter(LESSON_CHAPTER[cat]!)?.lesson && (
                   <button
                     onClick={(e) => { e.stopPropagation(); setLesson(getTopicReviewChapter(LESSON_CHAPTER[cat]!)!.lesson!); }}
                     className="mt-4 w-full rounded-2xl border-4 border-teal-200 bg-teal-50 hover:bg-teal-100 active:scale-95 transition-all px-3 py-2 text-teal-700 font-black text-base"
                   >📖 先看教學</button>
                 )}
                 {shiny && (
                   <button
                     disabled={!owned || shinyOwned}
                     onClick={(e) => { e.stopPropagation(); startBattle(cat, true); }}
                     className={`mt-4 w-full flex flex-col items-center gap-1 rounded-2xl border-4 px-3 py-3 text-center font-black transition-all ${owned && !shinyOwned ? 'bg-amber-50 border-amber-300 hover:bg-amber-100 active:scale-95' : 'bg-slate-50 border-slate-200 opacity-70'}`}
                   >
                     <img src={shiny.image} style={{filter: shiny.filter}} className={`w-28 h-28 object-contain shrink-0 ${owned ? '' : 'grayscale opacity-60'}`} />
                     <span className="flex flex-col items-center text-sm leading-snug">
                       <span className="text-amber-700">⭐ {shiny.name}</span>
                       <span className="text-slate-500">
                         {shinyOwned ? '✅ 已收服' : owned ? `閃光進度 ${shinyDays} / ${ELITE_DAYS_REQUIRED} 天` : '先收服牠，才能挑戰'}
                       </span>
                       {visitToday && !shinyOwned && <span className="text-rose-600">🎁 今日回訪：金幣加碼！</span>}
                     </span>
                   </button>
                 )}
              </div>
            )
          })}
        </div>
      </div>
    );
  }

  // Battle Phase
  if (phase === 'battle') {
    const currentQuestion = questions[currentQIndex];
    if (!currentQuestion) return null;
    const monster = MONSTER_DATA[isElite ? shinyIdFor(bossId!) : bossId!];

    const maskedSentence = currentQuestion.sentenceContext.split('___').map((part, idx, arr) => (
      <React.Fragment key={idx}>
        {part}
        {idx < arr.length - 1 && (
           <span className={`inline-block px-4 py-1 mx-2 rounded-xl border-b-8 ${lastAnswerCorrect === true ? 'bg-emerald-100 border-emerald-400 text-emerald-600' : lastAnswerCorrect === false ? 'bg-red-100 border-red-400 text-red-600' : 'bg-slate-100 border-slate-300 text-transparent transition-all'} min-w-[80px] text-center align-bottom`}>
             {lastAnswerCorrect !== null ? selectedAnswer : '???'}
           </span>
        )}
      </React.Fragment>
    ));

    return (
      <div className="max-w-4xl mx-auto p-4 md:p-8 w-full min-h-[90vh] flex flex-col relative touch-manipulation">
        
        {/* Top HUD */}
        <div className="flex justify-between items-center mb-6 bg-slate-900 p-4 rounded-[2rem] shadow-lg border-4 border-slate-800 text-white">
           <button onClick={() => setPhase('select')} className="bg-slate-700 p-3 rounded-2xl mr-2"><Home size={28}/></button>
           
           {/* Player HP */}
           <div className="flex items-center gap-1 bg-slate-800 px-4 py-3 rounded-2xl border-2 border-slate-700">
              <span className="text-lg font-bold text-slate-400 mr-2 hidden md:inline">愛心</span>
              {[...Array(maxHearts)].map((_, i) => (
                <Heart key={i} size={30} className={i < playerHp ? 'text-rose-500 fill-current' : 'text-slate-600 fill-current opacity-30'} />
              ))}
           </div>
           
           {/* Boss Info & HP */}
           <div className="flex-1 max-w-[280px] ml-auto">
             <div className="flex items-center gap-4 bg-rose-950 px-4 py-3 rounded-2xl border-2 border-rose-800 relative overflow-hidden">
               <div className="absolute right-0 top-0 bottom-0 bg-red-600 opacity-30" style={{width: `${(bossHp / maxBossHp) * 100}%`, transition: 'width 0.4s ease-out'}}></div>
               <img src={monster.image} style={{filter: monster.filter}} className="w-12 h-12 object-contain z-10" />
               <div className="flex flex-col items-end z-10 font-sans w-full">
                  <span className="text-xs font-bold text-rose-300 mb-1">{monster.name} - HP {bossHp}/{maxBossHp}</span>
                  <div className="text-sm font-black w-full bg-black/40 rounded-full h-4 overflow-hidden outline outline-1 outline-rose-700">
                      <div className="bg-rose-500 h-full" style={{width: `${(bossHp / maxBossHp) * 100}%`, transition: 'width 0.4s ease-out'}} />
                  </div>
               </div>
             </div>
           </div>
        </div>

        {/* Main Question Area */}
        <div className="bg-white flex-1 rounded-[2.5rem] shadow-2xl p-6 md:p-12 mb-8 border-8 border-white overflow-hidden relative flex flex-col">
            
            {/* Hit Effect overlay */}
            {lastAnswerCorrect === true && !showRule && (
               <div className="absolute inset-0 z-10 flex items-center justify-center bg-rose-600/80 backdrop-blur-sm animate-fade-in pointer-events-none">
                  <div className="text-9xl animate-bounce drop-shadow-[0_0_30px_rgba(255,255,255,1)]">💥</div>
               </div>
            )}

            <div className="text-center mb-8 flex-1 flex flex-col justify-center">
               <h2 className="text-4xl md:text-5xl font-black text-slate-800 leading-[1.6]">
                   {maskedSentence}
               </h2>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-auto">
               {currentQuestion.options.map((opt, idx) => (
                  <button
                     key={idx}
                     disabled={lastAnswerCorrect !== null}
                     onClick={() => handleAnswer(opt)}
                     className={`
                        relative p-6 md:p-8 text-3xl font-black rounded-[2rem] shadow-lg border-b-8 transition-all active:translate-y-2 active:border-b-0
                        ${selectedAnswer === opt && lastAnswerCorrect === false ? 'bg-red-500 text-white border-red-700' : 
                          selectedAnswer === opt && lastAnswerCorrect === true ? 'bg-emerald-500 text-white border-emerald-700' :
                          'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 hover:border-blue-300'}
                        disabled:opacity-90
                     `}
                  >
                     {opt}
                     {selectedAnswer === opt && lastAnswerCorrect === false && (
                        <XCircle size={32} className="absolute top-1/2 left-6 transform -translate-y-1/2 text-white/50" />
                     )}
                  </button>
               ))}
            </div>
        </div>

        {/* Rule Dialog */}
        {showRule && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4 touch-none">
             <div className="bg-white rounded-[3rem] p-8 max-w-2xl w-full text-center shadow-2xl animate-fade-in border-8 border-red-500">
                <div className="text-8xl mb-4 mt-2">{stuck ? '🤔' : '💔'}</div>
                <h3 className="text-4xl font-black text-slate-800 mb-4">{stuck ? '這個規則先停一下，一起看看' : '不小心被魔王攻擊了！'}</h3>
                <p className="text-3xl font-black text-emerald-600 mb-4">正確答案：{currentQuestion.correctAnswer}</p>
                {(() => {
                  const { short, hasMore } = shortReminder(currentQuestion.ruleReminder);
                  return (
                    <div className="bg-red-50 text-red-700 p-6 rounded-[2rem] font-black text-2xl text-left border-4 border-red-200 mb-6 shadow-inner">
                      {showMore ? currentQuestion.ruleReminder : short}
                      {hasMore && !showMore && (
                        <button onClick={() => setShowMore(true)} className="block mt-3 text-lg text-red-400 underline">多說一點</button>
                      )}
                    </div>
                  );
                })()}
                {stuck && selectedCategory !== null && LESSON_CHAPTER[selectedCategory] && getTopicReviewChapter(LESSON_CHAPTER[selectedCategory]!)?.lesson && (
                  <button
                    onClick={() => setLesson(getTopicReviewChapter(LESSON_CHAPTER[selectedCategory]!)!.lesson!)}
                    className="w-full mb-4 bg-amber-400 hover:bg-amber-500 text-slate-900 text-2xl font-black py-4 rounded-[2rem] border-b-8 border-amber-600"
                  >📖 去看教學（看完回來繼續）</button>
                )}
                <button
                   onClick={() => nextQuestion(false)}
                   className="w-full bg-slate-800 hover:bg-slate-700 text-white text-3xl font-black py-6 rounded-[2rem] shadow-xl border-b-8 border-slate-900 flex items-center justify-center gap-4"
                >繼續戰鬥 <ArrowRight size={32} /></button>
             </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'victory') {
    const monster = MONSTER_DATA[isElite ? shinyIdFor(bossId!) : bossId!];
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center relative border-8 border-yellow-400 bg-yellow-50 rounded-[3rem] m-8 shadow-2xl">
        <div className="text-9xl mb-8 animate-bounce drop-shadow-md">🏆</div>
        <h1 className="text-7xl font-black text-yellow-600 mb-6 drop-shadow-sm font-['Outfit']">討伐成功！</h1>
        <p className="text-3xl text-yellow-800 font-bold mb-8 leading-relaxed">
          你把「<span className="text-rose-600">{monster.name}</span>」打得落花流水！<br/>
          {isElite
            ? (bossProgress?.newlyUnlocked
                ? '十天的努力沒有白費，閃光版收進圖鑑囉！'
                : bossProgress?.owned
                  ? '閃光版已經在你的圖鑑裡囉！'
                  : `閃光進度：${bossProgress?.days ?? 1} / ${bossProgress?.required ?? ELITE_DAYS_REQUIRED} 天${bossProgress?.firstToday === false ? '（今天已經算過囉，明天再來）' : '，明天再來挑戰！'}`)
            : bossProgress?.newlyUnlocked
              ? '五天的努力沒有白費，成功將牠收服到圖鑑囉！'
              : bossProgress?.owned
                ? '牠已經在你的圖鑑裡囉！'
                : `收服進度：${bossProgress?.days ?? 1} / ${bossProgress?.required ?? BOSS_DAYS_REQUIRED} 天，明天再來挑戰！`}
          {visitBonus && (<><br/><span className="text-amber-600">🎁 今日回訪加碼！多拿 {ELITE_VISIT_BONUS_COINS} 金幣</span></>)}
        </p>
        <div className="relative mb-12">
           <div className="absolute inset-0 bg-yellow-200 blur-3xl rounded-full animate-pulse"></div>
           <img src={monster.image} style={{filter: monster.filter}} className="w-56 h-56 object-contain drop-shadow-2xl relative z-10" />
        </div>
        <button 
          onClick={() => setPhase('select')}
          className="bg-yellow-500 hover:bg-yellow-600 text-white text-4xl font-black py-6 px-16 border-b-8 border-yellow-700 rounded-[2.5rem] shadow-xl active:translate-y-2 active:border-b-0"
        >返回選關區</button>
      </div>
    );
  }

  if (phase === 'defeat') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8 text-center relative bg-slate-100 rounded-[3rem] m-8 shadow-inner border-4 border-slate-300">
        <div className="text-9xl mb-12 opacity-80 filter grayscale">☠️</div>
        <h1 className="text-6xl font-black text-slate-600 mb-6 drop-shadow-sm">討伐失敗...</h1>
        <p className="text-3xl text-slate-500 font-bold mb-12">愛心用光了，魔王這招實在太強啦！</p>
        <button 
          onClick={() => setPhase('select')}
          className="bg-slate-700 hover:bg-slate-800 text-white text-3xl font-black py-6 px-16 border-b-8 border-slate-900 rounded-[2.5rem] shadow-xl active:translate-y-2 active:border-b-0"
        >重新集結，再試一次！</button>
      </div>
    );
  }

  return null;
};

export default GrammarChallenge;
