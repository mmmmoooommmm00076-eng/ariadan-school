import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from 'firebase/auth';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { auth, db, configured } from './firebase';
import { GraduationCap, ShieldCheck, Video, Users, CalendarDays, LogOut, Sparkles, BookOpen, Clock3 } from 'lucide-react';

type SchoolClass = { id: string; title: string; teacher?: string; time?: string; description?: string; room?: string };
export default function App() {
  const [user, setUser] = useState<User|null>(null);
  const [role, setRole] = useState('student');
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => onAuthStateChanged(auth, async u => {
    setUser(u);
    if (!u || !configured) return;
    const { doc, getDoc } = await import('firebase/firestore');
    const snap = await getDoc(doc(db, 'users', u.uid));
    if (snap.exists()) setRole(snap.data().role || 'student');
  }), []);

  useEffect(() => {
    if (!user || !configured) return;
    return onSnapshot(query(collection(db, 'classes'), orderBy('createdAt', 'desc')), s =>
      setClasses(s.docs.map(d => ({ id: d.id, ...d.data() } as SchoolClass))));
  }, [user]);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    try { await signInWithEmailAndPassword(auth, email.trim(), password); }
    catch { setError('ورود ناموفق بود. اطلاعات حساب را بررسی کنید یا با مدیر سامانه تماس بگیرید.'); }
    finally { setBusy(false); }
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><GraduationCap size={27}/></div><div><b>اریادان</b><small>شکوه دانش، میراث ایران</small></div></div>
      <div className="top-actions"><span className="secure"><ShieldCheck size={16}/> سامانه آموزشی</span>{user && <button className="logout" onClick={()=>signOut(auth)}><LogOut size={16}/> خروج</button>}</div>
    </header>
    {!user ? <main className="login-layout">
      <section className="hero">
        <div className="eyebrow"><Sparkles size={16}/> دانش، آینده را می‌سازد</div>
        <h1>به دنیای یادگیری<br/><em>اریادان</em> خوش آمدید</h1>
        <p>کلاس‌های زنده، آموزش تعاملی و مسیر رشد شما؛ همه در یک فضای امن و یکپارچه.</p>
        <div className="hero-stats"><div><b>آموزش</b><span>هوشمند و تعاملی</span></div><div><b>کلاس زنده</b><span>از هر کجا</span></div><div><b>دسترسی امن</b><span>ویژه کاربران مجاز</span></div></div>
      </section>
      <section className="login-card">
        <div className="card-icon"><GraduationCap size={25}/></div><h2>ورود به حساب کاربری</h2><p className="muted">حساب شما توسط مدیر سامانه ایجاد می‌شود.</p>
        {!configured && <div className="notice">برای فعال شدن ورود واقعی، تنظیمات Firebase را در فایل <code>.env</code> وارد کنید. این نسخه آماده اتصال به سرویس است.</div>}
        <form onSubmit={login}><label>ایمیل یا شناسه حساب متصل به ایمیل</label><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/><label>رمز عبور</label><input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="رمز عبور حساب"/>{error && <div className="error">{error}</div>}<button className="primary" disabled={busy || !configured}>{busy?'در حال ورود…':'ورود به اریادان'} <span>←</span></button></form>
        <div className="login-foot"><ShieldCheck size={15}/> ورود فقط برای حساب‌های مجاز امکان‌پذیر است.</div>
      </section>
    </main> : <main className="dashboard">
      <div className="welcome"><div><span className="eyebrow">داشبورد شما</span><h1>درود، به اریادان خوش آمدید</h1><p>برای ادامه مسیر یادگیری، کلاس یا دوره خود را انتخاب کنید.</p></div><div className="welcome-badge"><GraduationCap size={34}/></div></div>
      <div className="dash-grid"><div className="dash-card"><BookOpen/><b>دوره‌های آموزشی</b><span>محتوای آموزشی و درس‌ها</span></div><div className="dash-card"><CalendarDays/><b>برنامه کلاس‌ها</b><span>جلسات و برنامه هفتگی</span></div><div className="dash-card"><Users/><b>حساب کاربری</b><span>نقش: {role==='admin'?'مدیر':role==='teacher'?'مدرس':'دانش‌آموز'}</span></div></div>
      <section className="classes"><div className="section-title"><div><h2>کلاس‌های شما</h2><p>کلاس‌های ثبت‌شده در سامانه</p></div><span className="count">{classes.length} کلاس</span></div>
        {classes.length ? <div className="class-list">{classes.map(c=><article className="class-item" key={c.id}><div className="class-icon"><Video/></div><div className="class-info"><b>{c.title}</b><span>{c.description||'کلاس آنلاین اریادان'}</span><small><Clock3 size={14}/> {c.time||'زمان‌بندی نشده'}</small></div><button className="join" onClick={()=>alert('برای اتصال کلاس زنده، LiveKit و تابع تولید توکن باید در پروژه پیکربندی شوند.')}>ورود به کلاس <span>←</span></button></article>)}</div> : <div className="empty"><CalendarDays size={32}/><b>هنوز کلاسی ثبت نشده</b><span>پس از ایجاد کلاس توسط مدیر، اینجا نمایش داده می‌شود.</span></div>}
      </section>
      {role==='admin' && <div className="admin-note"><ShieldCheck/> حساب شما مدیر سامانه است. برای مدیریت کاربران و ساخت کلاس، کنسول Firebase یا پنل مدیریتی اختصاصی را پس از راه‌اندازی Functions اضافه کنید.</div>}
    </main>}
    <footer><span>© اریادان — سامانه آموزش آنلاین</span><span>یادگیری، میراثی برای فردا</span></footer>
  </div>;
}