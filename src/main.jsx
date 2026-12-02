import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, Zap, Clock3, Heart, History, Trophy, RotateCcw, Check, Compass, Sun, Moon, Coffee, Flame, ArrowRight, Plus, X, Star, Target, Gift, ChevronRight, WandSparkles } from 'lucide-react';
import './style.css';

const moods = [
  {id:'bright',label:'На подъёме',emoji:'☀️',tone:'bright',desc:'Хочу свернуть горы'},
  {id:'calm',label:'Спокойно',emoji:'🌿',tone:'calm',desc:'Без спешки и суеты'},
  {id:'chaos',label:'Хаос внутри',emoji:'🌀',tone:'chaos',desc:'Нужен новый импульс'},
  {id:'tired',label:'На минималках',emoji:'🫠',tone:'tired',desc:'Давайте бережно'},
  {id:'curious',label:'Любопытно',emoji:'🪐',tone:'curious',desc:'Хочу попробовать новое'},
  {id:'social',label:'На общение',emoji:'🪩',tone:'social',desc:'Люди, идеи, движ'},
];
const questBank = [
 {title:'Охота за цветом',category:'Городской исследователь',emoji:'🎨',time:15,xp:45,desc:'Найди вокруг себя 5 предметов одного необычного цвета. Сфотографируй самый неожиданный.',steps:['Выбери цвет, который редко замечаешь','Найди 5 предметов этого цвета','Сделай фото своей находки'],moods:['bright','curious','chaos'],energy:2},
 {title:'Перезагрузка на 10%',category:'Мягкий режим',emoji:'🧘',time:10,xp:30,desc:'Устрой короткий цифровой детокс: вода, воздух и никаких уведомлений.',steps:['Поставь телефон в режим «не беспокоить»','Выпей стакан воды','Проведи 5 минут у окна или на улице'],moods:['tired','calm'],energy:1},
 {title:'Квест незнакомца',category:'Социальный эксперимент',emoji:'💬',time:20,xp:60,desc:'Начни маленький разговор: спроси рекомендацию, поблагодари или сделай искренний комплимент.',steps:['Выбери безопасную и комфортную ситуацию','Задай один открытый вопрос или скажи комплимент','Отметь, что почувствовал после'],moods:['social','bright','curious'],energy:2},
 {title:'Микро-приключение',category:'Исследование',emoji:'🧭',time:30,xp:75,desc:'Пройди незнакомой дорогой до ближайшей точки, где ещё не бывал.',steps:['Открой карту или выбери новый поворот','Прогуляйся 15–20 минут','Запомни одну интересную деталь'],moods:['bright','curious'],energy:3},
 {title:'Комната будущего',category:'Креативная лаборатория',emoji:'🚀',time:25,xp:65,desc:'Представь идеальный день через год и создай мини-мудборд из 4 картинок или слов.',steps:['Опиши, как начинается твой идеальный день','Найди 4 визуальных или словесных образа','Сохрани их в заметки'],moods:['curious','calm','chaos'],energy:2},
 {title:'Тайный саундтрек',category:'Музыкальный ритуал',emoji:'🎧',time:12,xp:35,desc:'Найди трек, который идеально описывает сегодняшний день, и послушай его без отвлечений.',steps:['Выбери трек по настроению','Убери экран на время прослушивания','Запиши одну строчку о своих ощущениях'],moods:['tired','calm','chaos','social'],energy:1},
 {title:'Доброе дело инкогнито',category:'Побочный сюжет',emoji:'🦸',time:20,xp:55,desc:'Сделай маленькое полезное действие так, чтобы не ждать благодарности.',steps:['Заметь, где кому-то нужна помощь','Сделай одно небольшое доброе дело','Не рассказывай об этом — просто сохрани ощущение'],moods:['social','calm','bright'],energy:2},
 {title:'Босс-файт с хаосом',category:'Фокус и энергия',emoji:'⚡',time:18,xp:60,desc:'Выбери одну зависшую задачу и победи её за один короткий спринт.',steps:['Запиши одну задачу, которая висит давно','Поставь таймер на 15 минут','Сделай только первый конкретный шаг'],moods:['chaos','bright'],energy:3},
 {title:'Археолог воспоминаний',category:'Тёплый флешбек',emoji:'📼',time:15,xp:40,desc:'Найди старое фото или сообщение и восстанови историю того момента.',steps:['Открой галерею за прошлый год','Выбери фото, которое вызывает эмоцию','Запиши, что хочется сохранить из того времени'],moods:['calm','tired','curious'],energy:1},
 {title:'Мини-шеф',category:'Вкусное открытие',emoji:'🍓',time:25,xp:65,desc:'Собери необычный перекус из того, что уже есть дома. Назови своё блюдо.',steps:['Открой холодильник и выбери 3 ингредиента','Придумай неожиданное сочетание','Дай блюду смешное название'],moods:['bright','social','curious'],energy:2},
 {title:'Тихая победа',category:'Забота о себе',emoji:'🌙',time:8,xp:25,desc:'Сделай одну вещь, которую давно откладывал ради собственного комфорта.',steps:['Выбери маленькое действие для себя','Сделай его прямо сейчас','Похвали себя за выполненное'],moods:['tired','calm'],energy:1},
 {title:'Охота за перспективой',category:'Смена ракурса',emoji:'📸',time:20,xp:50,desc:'Посмотри на привычное место под новым углом: снизу, сверху, через отражение или рамку.',steps:['Выбери знакомое место','Найди необычный ракурс','Сделай фото или мысленно сохрани кадр'],moods:['curious','chaos','bright'],energy:2},
];
const defaults = {xp:0,completed:[],favorites:[],history:[],streak:0,lastDay:null};
function readStore(){try{return {...defaults,...JSON.parse(localStorage.getItem('moodquest-data')||'{}')}}catch{return defaults}}
function App(){
 const [store,setStore]=useState(readStore);
 const [mood,setMood]=useState('curious');
 const [energy,setEnergy]=useState(2);
 const [minutes,setMinutes]=useState(20);
 const [quest,setQuest]=useState(null);
 const [done,setDone]=useState([]);
 const [tab,setTab]=useState('create');
 const [showAll,setShowAll]=useState(false);
 const [toast,setToast]=useState('');
 useEffect(()=>localStorage.setItem('moodquest-data',JSON.stringify(store)),[store]);
 const level=Math.floor(store.xp/250)+1, progress=store.xp%250/250*100;
 const pickQuest=()=>{
   const pool=questBank.filter(q=>q.moods.includes(mood)&&q.energy<=energy&&q.time<=minutes);
   const options=pool.length?pool:questBank.filter(q=>q.time<=minutes);
   const chosen=options[Math.floor(Math.random()*options.length)];
   setQuest(chosen);setDone([]);
   setStore(s=>({...s,history:[{...chosen,at:new Date().toISOString()},...s.history].slice(0,30)}));
   setTab('create');
 };
 const complete=()=>{
   if(!quest)return;
   if(done.length!==quest.steps.length){setToast('Сначала отметь все этапы квеста ✨');setTimeout(()=>setToast(''),2400);return}
   setStore(s=>({...s,xp:s.xp+quest.xp,completed:[{...quest,at:new Date().toISOString()},...s.completed]}));
   setToast(`Квест пройден! +${quest.xp} XP`);setTimeout(()=>setToast(''),2600);
   setQuest(null);setDone([]);
 };
 const toggleFav=(q)=>setStore(s=>({...s,favorites:s.favorites.some(x=>x.title===q.title)?s.favorites.filter(x=>x.title!==q.title):[q,...s.favorites]}));
 const isFav=quest&&store.favorites.some(x=>x.title===quest.title);
 const fmt=d=>new Date(d).toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
 return <div className="app-shell">
  <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span><span>mood<span className="brand-accent">quest</span></span></a><nav><button className={tab==='create'?'nav-active':''} onClick={()=>setTab('create')}>Создать квест</button><button className={tab==='saved'?'nav-active':''} onClick={()=>setTab('saved')}>Избранное <span className="nav-count">{store.favorites.length}</span></button><button className={tab==='history'?'nav-active':''} onClick={()=>setTab('history')}>История</button></nav><div className="profile-pill"><span className="avatar">✦</span><span>Уровень {level}</span></div></header>
  <main>
   <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"></span> ТВОЯ ПЕРСОНАЛЬНАЯ ВСЕЛЕННАЯ</div><h1>Не жди идеального дня.<br/><span>Создай маленькое приключение.</span></h1><p>Настройся на себя — и преврати обычные 10 минут в историю, которую захочется запомнить.</p><div className="hero-tags"><span><Zap size={14}/> Без давления</span><span><Compass size={14}/> Каждый день новый сюжет</span></div></div><div className="orbit-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="planet">✦</div><span className="float f1">☄️</span><span className="float f2">🌙</span><span className="float f3">✧</span><div className="orbit-caption">YOUR DAY<br/>YOUR QUEST</div></div></section>
   <section className="stats-row"><div className="stat-card"><div className="stat-icon purple"><Trophy size={18}/></div><div><small>ТВОЙ УРОВЕНЬ</small><strong>LVL {level}</strong></div><div className="stat-side">✦</div></div><div className="stat-card xp-card"><div className="stat-icon yellow"><Zap size={18}/></div><div className="stat-grow"><small>ОПЫТ ДО СЛЕДУЮЩЕГО УРОВНЯ</small><strong>{store.xp} <em>XP</em></strong><div className="xp-track"><span style={{width:progress+'%'}}/></div></div><div className="xp-next">{Math.ceil(250-store.xp%250)} XP</div></div><div className="stat-card"><div className="stat-icon pink"><Flame size={18}/></div><div><small>ПРОЙДЕНО КВЕСТОВ</small><strong>{store.completed.length}</strong></div><div className="stat-side">↗</div></div></section>
   {tab==='create'&&<section className="workspace"><div className="section-heading"><div><div className="eyebrow muted">01 / НАСТРОЙКА</div><h2>Какой ты сегодня?</h2><p>Нет правильных ответов. Выбирай то, что ближе именно сейчас.</p></div><div className="step-badge">3 шага <span>•</span> 30 секунд</div></div>
    <div className="mood-grid">{moods.map(m=><button key={m.id} onClick={()=>setMood(m.id)} className={`mood-card ${mood===m.id?'selected':''}`}><span className="mood-emoji">{m.emoji}</span><span className="mood-name">{m.label}</span><span className="mood-desc">{m.desc}</span>{mood===m.id&&<span className="selected-check"><Check size={12}/></span>}</button>)}</div>
    <div className="controls-grid"><div className="control-card"><div className="control-title"><span className="control-icon"><Zap size={17}/></span><div><strong>Сколько у тебя энергии?</strong><small>Выбирай честно — мы подстроимся</small></div></div><div className="energy-options">{[{v:1,e:'🪫',t:'Мало'},{v:2,e:'🔋',t:'Нормально'},{v:3,e:'⚡',t:'Много'}].map(x=><button key={x.v} className={energy===x.v?'choice-active':''} onClick={()=>setEnergy(x.v)}><span>{x.e}</span>{x.t}</button>)}</div></div>
    <div className="control-card"><div className="control-title"><span className="control-icon"><Clock3 size={17}/></span><div><strong>Сколько есть времени?</strong><small>Даже 8 минут — уже приключение</small></div></div><div className="time-options">{[10,20,30,45,60].map(t=><button key={t} onClick={()=>setMinutes(t)} className={minutes===t?'choice-active':''}>{t}<small>мин</small></button>)}</div></div></div>
    <div className="generate-row"><div><span className="sparkle-mini">✦</span><strong>Готов к своему сюжету?</strong><small>Подберём квест под твоё состояние</small></div><button className="generate-btn" onClick={pickQuest}><WandSparkles size={18}/> Сгенерировать квест <ArrowRight size={17}/></button></div>
    {quest&&<div className="quest-result"><div className="quest-top"><div className="eyebrow muted">ТВОЙ СЕГОДНЯШНИЙ КВЕСТ</div><button className={`heart-btn ${isFav?'hearted':''}`} onClick={()=>toggleFav(quest)} title="В избранное"><Heart size={18} fill={isFav?'currentColor':'none'}/></button></div><div className="quest-main"><div className="quest-emoji">{quest.emoji}</div><div className="quest-info"><span className="quest-category">{quest.category}</span><h3>{quest.title}</h3><p>{quest.desc}</p><div className="quest-meta"><span><Clock3 size={14}/>{quest.time} минут</span><span><Zap size={14}/>+{quest.xp} XP</span><span><Target size={14}/>{quest.steps.length} этапа</span></div></div></div><div className="quest-steps"><div className="steps-title">ТВОЙ МАРШРУТ <span>{done.length}/{quest.steps.length} выполнено</span></div>{quest.steps.map((s,i)=><button className={`step-row ${done.includes(i)?'step-done':''}`} key={i} onClick={()=>setDone(d=>d.includes(i)?d.filter(x=>x!==i):[...d,i])}><span className="step-check">{done.includes(i)?<Check size={14}/>:i+1}</span><span>{s}</span></button>)}</div><div className="quest-footer"><button className="secondary-btn" onClick={pickQuest}><RotateCcw size={15}/> Другой квест</button><button className="complete-btn" onClick={complete} disabled={done.length!==quest.steps.length}>Завершить квест <ArrowRight size={16}/></button></div></div>}
   </section>}
   {tab==='saved'&&<section className="list-panel"><div className="section-heading"><div><div className="eyebrow muted">ТВОЯ КОЛЛЕКЦИЯ</div><h2>Избранные квесты</h2><p>Сюжеты, к которым хочется вернуться.</p></div><span className="count-chip">{store.favorites.length} сохранено</span></div>{store.favorites.length?<div className="saved-grid">{store.favorites.map(q=><article className="saved-card" key={q.title}><span className="saved-emoji">{q.emoji}</span><div className="quest-category">{q.category}</div><h3>{q.title}</h3><p>{q.desc}</p><div className="saved-bottom"><span><Clock3 size={13}/>{q.time} мин · +{q.xp} XP</span><button onClick={()=>{setQuest(q);setDone([]);setTab('create')}}>Открыть <ArrowRight size={14}/></button><button className="remove-btn" onClick={()=>toggleFav(q)}><X size={15}/></button></div></article>)}</div>:<Empty icon="♡" title="Пока пусто" text="Сохраняй квесты сердечком — они появятся здесь."/>}</section>}
   {tab==='history'&&<section className="list-panel"><div className="section-heading"><div><div className="eyebrow muted">ТВОЙ ПУТЬ</div><h2>История приключений</h2><p>Каждая попытка — часть твоей истории.</p></div><span className="count-chip">{store.history.length} создано</span></div>{store.history.length?<div className="history-list">{store.history.map((q,i)=><div className="history-item" key={i}><span className="history-emoji">{q.emoji}</span><div className="history-text"><strong>{q.title}</strong><small>{q.category} · {fmt(q.at)}</small></div><span className="history-xp">+{q.xp} XP</span></div>)}</div>:<Empty icon="◷" title="История ещё не написана" text="Сгенерируй первый квест — и он появится здесь."/>}</section>}
   <section className="bottom-note"><div className="note-icon"><Gift size={18}/></div><div><strong>Маленький шаг — тоже победа.</strong><p>MoodQuest не про продуктивность 24/7. Он про то, чтобы замечать жизнь и добавлять в неё немного игры.</p></div><span className="note-star">✳</span></section>
  </main><footer><span>© 2026 MOODQUEST</span><span>СОЗДАНО ДЛЯ ТВОИХ МАЛЕНЬКИХ БОЛЬШИХ ДНЕЙ ✦</span><span>MADE WITH <Heart size={12} fill="currentColor"/> & CURIOSITY</span></footer>
  {toast&&<div className="toast"><Sparkles size={16}/>{toast}</div>}
 </div>
}
function Empty({icon,title,text}){return <div className="empty-state"><div>{icon}</div><h3>{title}</h3><p>{text}</p></div>}
createRoot(document.getElementById('root')).render(<App/>);
