import React, { useEffect, useRef, useState } from 'react';
import { BotAvatar } from 'bot-avatars';
import { ThinkingOrb } from 'thinking-orbs';
import { BorderBeam } from 'border-beam';
import { MetalFx } from 'metal-fx';

const SCRIPT = [
  {
    q: 'Здравствуйте! Можно записаться на маникюр в субботу?',
    orb: 'searching',
    a: 'Здравствуйте! В субботу свободно 11:00, 14:30 и 17:00 у мастера Алины. Какое время удобно?',
  },
  {
    q: '14:30, и сколько стоит с покрытием?',
    orb: 'solving',
    a: 'Маникюр с покрытием гель-лаком — 3 500 ₽, около 1,5 часа. Записала вас на субботу, 14:30 ✨ Напомню за день и за 2 часа.',
  },
  {
    q: 'А парковка у вас есть?',
    orb: 'connecting',
    a: 'Да, бесплатная парковка во дворе, въезд со стороны ул. Садовой. Схему проезда отправлю вместе с напоминанием.',
  },
];

function ChatDemo() {
  const [msgs, setMsgs] = useState([]);
  const [step, setStep] = useState(0);
  const [thinking, setThinking] = useState(null);
  const box = useRef(null);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [msgs, thinking]);

  const next = () => {
    if (thinking) return;
    if (step >= SCRIPT.length) {
      setMsgs([]);
      setStep(0);
      return;
    }
    const s = SCRIPT[step];
    setMsgs((m) => [...m, { from: 'user', text: s.q }]);
    setThinking(s.orb);
    setTimeout(() => {
      setThinking(null);
      setMsgs((m) => [...m, { from: 'bot', text: s.a }]);
      setStep((x) => x + 1);
    }, 1700);
  };

  const done = step >= SCRIPT.length && !thinking;

  return (
    <BorderBeam colorVariant="ocean" theme="dark" borderRadius={24} strength={0.8}>
      <div className="chat">
        <div className="chat-head">
          <BotAvatar type="clover" size={40} state={thinking ? 'working' : 'default'} color="#a78bfa" />
          <div>
            <div className="chat-name">Мира · салон «Лаванда»</div>
            <div className="chat-status">{thinking ? 'печатает…' : 'онлайн 24/7'}</div>
          </div>
        </div>
        <div className="chat-body" ref={box}>
          {msgs.length === 0 && (
            <div className="chat-empty">Нажмите кнопку ниже — клиент напишет боту</div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={`bubble ${m.from}`}>{m.text}</div>
          ))}
          {thinking && (
            <div className="bubble bot thinking">
              <ThinkingOrb state={thinking} size={32} theme="dark" color="#c4b5fd" />
              <span>Мира проверяет расписание…</span>
            </div>
          )}
        </div>
        <button className="chat-btn" onClick={next} disabled={!!thinking}>
          {done ? '↺ Начать заново' : step === 0 ? 'Написать боту' : 'Следующее сообщение'}
        </button>
      </div>
    </BorderBeam>
  );
}

const FEATURES = [
  { bot: 'flower', color: '#f9a8d4', orb: 'searching', t: 'Запись без администратора', d: 'Бот видит свободные окна мастеров и записывает клиента сам — в YCLIENTS, Google-календарь или таблицу.' },
  { bot: 'droid', color: '#93c5fd', orb: 'listening', t: 'Отвечает как живой', d: 'Цены, услуги, адрес, акции — по вашей базе знаний. Понимает голосовые и опечатки.' },
  { bot: 'cat', color: '#fcd34d', orb: 'connecting', t: 'Все каналы в одном', d: 'Telegram, Instagram Direct, WhatsApp и виджет на сайте. Заявки — вам в один чат.' },
  { bot: 'star', color: '#86efac', orb: 'weaving', t: 'Возвращает клиентов', d: 'Напоминания о записи, повторные визиты, отзывы после посещения — автоматически.' },
];

const PLANS = [
  { name: 'Старт', price: '25 000 ₽', beam: false, items: ['Бот в Telegram', 'Ответы на частые вопросы', 'Заявки в чат администратора', 'Запуск за 5 дней'] },
  { name: 'Бизнес', price: '45 000 ₽', beam: true, items: ['Telegram + Instagram', 'Онлайн-запись в календарь', 'Напоминания клиентам', 'ИИ-ответы по базе знаний', 'Запуск за 7–10 дней'] },
  { name: 'Сеть', price: 'от 70 000 ₽', beam: false, items: ['Все каналы + сайт', 'Интеграция с CRM', 'Несколько филиалов', 'Аналитика и отчёты'] },
];

const TG = 'Femboyak228';

function Plan({ p, onPick }) {
  const card = (
    <div className={`plan ${p.beam ? 'hot' : ''}`}>
      {p.beam && <div className="plan-tag">Популярный</div>}
      <div className="plan-name">{p.name}</div>
      <div className="plan-price">{p.price}</div>
      <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
      <a href="#contact" className="plan-btn" onClick={() => onPick(p.name)}>Выбрать</a>
    </div>
  );
  return p.beam ? (
    <BorderBeam colorVariant="colorful" theme="dark" borderRadius={22}>{card}</BorderBeam>
  ) : card;
}

export default function App() {
  const [sent, setSent] = useState(false);
  const [plan, setPlan] = useState('Бизнес');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', business: '', channels: 'Telegram', task: '' });
  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const text = `Здравствуйте! Хочу заказать ИИ-бота.\nИмя: ${form.name}\nБизнес: ${form.business}\nТариф: ${plan}\nКаналы: ${form.channels}\nЗадача: ${form.task || '—'}`;
  const submit = async (e) => {
    e.preventDefault();
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); }
    window.open(`https://t.me/${TG}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };
  return (
    <>
      <header className="nav">
        <div className="logo">
          <BotAvatar type="clover" size={30} color="#a78bfa" />
          <span>Мира</span>
        </div>
        <nav>
          <a href="#how">Возможности</a>
          <a href="#demo">Демо</a>
          <a href="#price">Цены</a>
        </nav>
        <a href="#contact" className="nav-cta">Подключить</a>
      </header>

      <section className="hero">
        <div className="hero-text">
          <div className="pill"><ThinkingOrb state="breathing" size={20} theme="dark" color="#c4b5fd" /> ИИ-администратор для салонов и студий</div>
          <h1>Записывает клиентов, пока вы&nbsp;работаете</h1>
          <p>Мира отвечает в Telegram и Instagram за 3 секунды, записывает на свободное время и напоминает о визите. Без выходных и больничных.</p>
          <div className="hero-cta">
            <MetalFx preset="chromatic" theme="dark">
              <a href="#contact" className="metal-btn">Получить демо</a>
            </MetalFx>
            <a href="#demo" className="ghost-btn">Посмотреть, как работает →</a>
          </div>
          <div className="stats">
            <div><b>3 сек</b><span>время ответа</span></div>
            <div><b>24/7</b><span>без выходных</span></div>
            <div><b>−70%</b><span>рутины админа</span></div>
          </div>
        </div>
        <div className="hero-bots">
          {['clover', 'flower', 'droid', 'cat', 'star', 'ghost'].map((t, i) => (
            <div key={t} className={`hb hb${i}`}>
              <BotAvatar type={t} size={i === 0 ? 180 : 92} state={i === 0 ? 'working' : i === 5 ? 'sleeping' : 'default'} />
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="section">
        <h2>Что умеет бот</h2>
        <div className="features">
          {FEATURES.map((f) => (
            <div className="feature" key={f.t}>
              <div className="feature-top">
                <BotAvatar type={f.bot} size={56} color={f.color} />
                <ThinkingOrb state={f.orb} size={32} theme="dark" color={f.color} />
              </div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="section demo">
        <div className="demo-text">
          <h2>Попробуйте сами</h2>
          <p>Так выглядит диалог клиента с ботом. Мира сверяется с расписанием, называет цену и сама ставит запись — администратор только получает уведомление.</p>
          <ol>
            <li>Клиент пишет в любое время</li>
            <li>Бот находит окно и записывает</li>
            <li>Вам приходит готовая заявка</li>
          </ol>
        </div>
        <ChatDemo />
      </section>

      <section id="price" className="section">
        <h2>Стоимость запуска</h2>
        <p className="sub">Разовая оплата за разработку. Предоплата 10%, остальное — после запуска.</p>
        <div className="plans">{PLANS.map((p) => <Plan key={p.name} p={p} onPick={setPlan} />)}</div>
      </section>

      <section id="contact" className="section contact">
        <BorderBeam size="pulse-inner" colorVariant="candy" theme="dark" borderRadius={28}>
          <div className="contact-card">
            <BotAvatar type="clover" size={72} state={sent ? 'working' : 'default'} color="#a78bfa" />
            {sent ? (
              <>
                <h2>Открываем Telegram…</h2>
                <p>Заявка подставлена в чат — осталось нажать «Отправить».{copied ? ' Текст также скопирован: если поле пустое, просто вставьте его.' : ''}</p>
                <pre className="req">{text}</pre>
                <div className="contact-actions">
                  <a className="tg-btn" href={`https://t.me/${TG}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Открыть Telegram ещё раз</a>
                  <button type="button" className="link-btn" onClick={() => setSent(false)}>Изменить заявку</button>
                </div>
              </>
            ) : (
              <>
                <h2>Заказать бота для своего бизнеса</h2>
                <p>Заполните заявку — она откроется в Telegram у разработчика. Ответим в течение часа и соберём демо с вашими услугами.</p>
                <form onSubmit={submit}>
                  <input required placeholder="Ваше имя" value={form.name} onChange={upd('name')} />
                  <input required placeholder="Бизнес: салон, студия, кафе…" value={form.business} onChange={upd('business')} />
                  <div className="row">
                    <select value={plan} onChange={(e) => setPlan(e.target.value)}>
                      {PLANS.map((p) => <option key={p.name} value={p.name}>Тариф: {p.name}</option>)}
                      <option value="Не знаю, нужна консультация">Нужна консультация</option>
                    </select>
                    <select value={form.channels} onChange={upd('channels')}>
                      <option>Telegram</option>
                      <option>Instagram</option>
                      <option>Telegram + Instagram</option>
                      <option>WhatsApp</option>
                      <option>Все каналы + сайт</option>
                    </select>
                  </div>
                  <textarea rows={3} placeholder="Что должен делать бот? (необязательно)" value={form.task} onChange={upd('task')} />
                  <button type="submit">Отправить заявку в Telegram</button>
                  <a className="direct" href={`https://t.me/${TG}`} target="_blank" rel="noreferrer">или написать напрямую: @{TG}</a>
                </form>
              </>
            )}
          </div>
        </BorderBeam>
      </section>

      <footer>
        Дизайн и разработка — Kotik Tortik Tech · <a href={`https://t.me/${TG}`} target="_blank" rel="noreferrer">Telegram</a> ·{' '}
        <a href="https://github.com/121kirillmorti" target="_blank" rel="noreferrer">GitHub</a>
        <div className="credits">UI-эффекты: border-beam, thinking-orbs, bot-avatars, metal-fx (libraries.dev, MIT)</div>
      </footer>
    </>
  );
}
