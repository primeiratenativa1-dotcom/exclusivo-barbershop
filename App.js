import { useState, useEffect, useRef } from "react";

// ─── CONFIG ───────────────────────────────────────────────────────────────────
// ⚠️  Substitui pelo teu Resend API key (começa com re_...)
const RESEND_API_KEY = "re_JwwPUDQ9_Ee26qD7Bfgzgb5P6cU9A7UWk";
const FROM_EMAIL     = "Exclusivo Barbershop <onboarding@resend.dev>";
// URL base do site — quando fizeres deploy muda isto para o URL real
const SITE_URL       = typeof window !== "undefined" ? window.location.origin : "https://exclusivo.pt";

// ─── SF SYMBOLS ──────────────────────────────────────────────────────────────
const SFIcon = ({ name, size = 20, color = "currentColor", style = {} }) => {
  const icons = {
    scissors:     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>,
    razor:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M4 3l16 9-16 9V3z"/></svg>,
    beard:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z"/><path d="M5 12c0 5 3 8 7 9 4-1 7-4 7-9"/></svg>,
    child:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="8" r="4"/><path d="M8 16l-2 5h12l-2-5"/><path d="M9 16c0 1.66 1.34 3 3 3s3-1.34 3-3"/></svg>,
    sparkles:     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"/></svg>,
    drop:         <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>,
    calendar:     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    clock:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    person:       <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    phone:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.84 12 19.79 19.79 0 0 1 1.77 3.42 2 2 0 0 1 3.74 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.29 6.29l1.28-1.28a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    mail:         <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    location:     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    star:         <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={style}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    checkmark:    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="20 6 9 17 4 12"/></svg>,
    xmark:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={style}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    lock:         <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    message:      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    ban:          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>,
    trash:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
    send:         <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    chevronRight: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="9 18 15 12 9 6"/></svg>,
    chevronLeft:  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="15 18 9 12 15 6"/></svg>,
    house:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    note:         <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    table:        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>,
  };
  return icons[name] || null;
};

// ─── DATA ────────────────────────────────────────────────────────────────────
const SERVICES = [
  { id:1, name:"Corte de Cabelo", duration:60, price:12, iconName:"scissors" },
  { id:2, name:"Corte + Barba",   duration:60, price:18, iconName:"razor"    },
  { id:3, name:"Barba Completa",  duration:60, price:10, iconName:"beard"    },
  { id:4, name:"Corte Infantil",  duration:60, price:8,  iconName:"child"    },
  { id:5, name:"Degradê",         duration:60, price:14, iconName:"sparkles" },
  { id:6, name:"Hidratação",      duration:60, price:8,  iconName:"drop"     },
];
const HOURS_WEEKDAY  = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00","18:00","19:00"];
const HOURS_SATURDAY = ["09:00","10:00","11:00","12:00"];
const INFO = {
  name:"Exclusivo Barbershop",
  address:"Rua Luís Santos Silva nº29, 7540-223 Santiago do Cacém",
  phone:"939 614 244",
  hours:{ "Seg–Sex":"09:00–19:00", "Sábado":"09:00–13:00", "Domingo":"Fechado" }
};
const ADMIN_PASS = "exclusivo2024";
const SYSTEM_PROMPT = `És o assistente virtual do Exclusivo Barbershop, em Santiago do Cacém.
Respondes sempre em português de Portugal, de forma simpática, direta e masculina.
Morada: ${INFO.address} | Tel: ${INFO.phone} | Seg–Sex 09:00–19:00, Sáb 09:00–13:00, Dom Fechado
Serviços: Corte 12€, Corte+Barba 18€, Barba 10€, Infantil 8€, Degradê 14€, Hidratação 8€
Para marcações pede ao cliente que use o botão "Marcar" no site ou ligue para ${INFO.phone}.
Sê conciso — máximo 3 frases.`;

// ─── UTILS ───────────────────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().split("T")[0];
const fmtDate  = (d) => new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"});
const fmtShort = (d) => new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{weekday:"short",day:"numeric",month:"short"});
const genId    = () => Math.random().toString(36).slice(2,9).toUpperCase();
const getDOW   = (d) => new Date(d+"T12:00:00").getDay();
const pad      = (n) => String(n).padStart(2,"0");

// ─── BLOCKED DAYS HELPERS ────────────────────────────────────────────────────
const getBlockedHours = (blockedDays, date) => {
  const s = new Set();
  blockedDays.filter(b=>b.date===date).forEach(b=>{
    if(b.type==="hours") b.hours.forEach(h=>s.add(h));
    if(b.type==="range") [...HOURS_WEEKDAY,...HOURS_SATURDAY].forEach(h=>{ if(h>=b.from&&h<=b.to) s.add(h); });
  });
  return s;
};
const isDayFullyBlocked = (bd,d) => bd.some(b=>b.date===d&&b.type==="day");
const hasAnyBlock       = (bd,d) => bd.some(b=>b.date===d);

// ─── STORAGE ─────────────────────────────────────────────────────────────────
const ls = {
  get: (k,fb=[]) => { try{ return JSON.parse(localStorage.getItem(k)||JSON.stringify(fb)); }catch{ return fb; }},
  set: (k,v)     => localStorage.setItem(k,JSON.stringify(v)),
};

// ─── EMAIL SERVICE (Resend) ───────────────────────────────────────────────────
const sendEmail = async ({to, subject, html}) => {
  if(!RESEND_API_KEY || RESEND_API_KEY.includes("XXXXX")) {
    console.log("📧 [DEMO] Email para:", to, "| Assunto:", subject);
    return {ok:true, demo:true};
  }
  try {
    const r = await fetch("https://api.resend.com/emails",{
      method:"POST",
      headers:{ "Authorization":`Bearer ${RESEND_API_KEY}`, "Content-Type":"application/json" },
      body: JSON.stringify({ from:FROM_EMAIL, to, subject, html })
    });
    return {ok:r.ok};
  } catch(e) { return {ok:false, error:e.message}; }
};

// ─── EMAIL TEMPLATES ─────────────────────────────────────────────────────────
const emailBase = (content) => `
<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
  body{margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Arial,sans-serif}
  .wrap{max-width:560px;margin:0 auto;padding:40px 20px}
  .logo{text-align:center;margin-bottom:32px}
  .logo-name{font-size:28px;font-weight:900;letter-spacing:4px;color:#f0e8d8}
  .logo-sub{font-size:9px;letter-spacing:6px;color:#c9a84c;margin-top:2px}
  .card{background:#111;border:1px solid #1e1e1e;border-radius:12px;padding:32px}
  h2{color:#f0e8d8;font-size:22px;margin:0 0 8px}
  .gold{color:#c9a84c}
  .row{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #1a1a1a;font-size:14px}
  .label{color:#555} .value{color:#f0e8d8;font-weight:600}
  .btn{display:block;text-align:center;background:linear-gradient(135deg,#c9a84c,#e8c96a);color:#0a0a0a;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:700;letter-spacing:1px;font-size:13px;margin:24px 0 0}
  .btn-outline{display:block;text-align:center;border:1px solid #c9a84c;color:#c9a84c;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:13px;margin:12px 0 0}
  .footer{text-align:center;color:#333;font-size:11px;margin-top:28px;line-height:1.8}
  .tag{display:inline-block;background:rgba(201,168,76,.1);border:1px solid rgba(201,168,76,.2);color:#c9a84c;border-radius:20px;padding:3px 12px;font-size:12px;margin:2px}
  .stars{font-size:24px;letter-spacing:4px;margin:16px 0}
</style></head>
<body><div class="wrap">
  <div class="logo"><div class="logo-name">EXCLUSIVO</div><div class="logo-sub">BARBERSHOP</div></div>
  ${content}
  <div class="footer">${INFO.address}<br>${INFO.phone} · exclusivobarbershop@gmail.com</div>
</div></body></html>`;

const confirmationEmail = (b) => emailBase(`
<div class="card">
  <h2>Marcação <span class="gold">Confirmada</span> ✓</h2>
  <p style="color:#666;font-size:13px;margin:4px 0 20px">Olá ${b.name}, a tua marcação está confirmada.</p>
  <div style="margin-bottom:16px">${(b.serviceNames||[b.serviceName]).map(n=>`<span class="tag">${n}</span>`).join("")}</div>
  <div class="row"><span class="label">Data</span><span class="value">${fmtDate(b.date)}</span></div>
  <div class="row"><span class="label">Hora</span><span class="value">${b.time}h</span></div>
  <div class="row"><span class="label">Referência</span><span class="value">#${b.id}</span></div>
  <div class="row"><span class="label">Total</span><span class="value">${b.servicePrice}€</span></div>
  ${b.notes?`<div style="margin-top:14px;padding:10px 14px;background:rgba(201,168,76,.05);border-left:3px solid #c9a84c;border-radius:0 6px 6px 0;font-size:13px;color:#888;font-style:italic">"${b.notes}"</div>`:""}
  <a class="btn" href="${SITE_URL}?manage=${b.id}&token=${b.token}">Gerir a Minha Marcação</a>
  <a class="btn-outline" href="${SITE_URL}?cancel=${b.id}&token=${b.token}">Cancelar Marcação</a>
</div>
<p style="text-align:center;color:#444;font-size:12px;margin-top:20px">Precisas de ajuda? Liga para ${INFO.phone}</p>`);

const reviewEmail = (b) => emailBase(`
<div class="card">
  <h2>Como correu o teu <span class="gold">corte</span>? ✂️</h2>
  <p style="color:#666;font-size:13px;margin:4px 0 20px">Olá ${b.name}, esperamos que tenhas ficado satisfeito! A tua opinião ajuda-nos a melhorar.</p>
  <div class="stars">⭐⭐⭐⭐⭐</div>
  <p style="color:#888;font-size:13px">Deixa a tua avaliação — demora menos de 30 segundos.</p>
  <a class="btn" href="${SITE_URL}?review=${b.id}&token=${b.token}">Avaliar o Meu Corte</a>
</div>
<p style="text-align:center;color:#333;font-size:11px;margin-top:20px">Obrigado pela confiança · Exclusivo Barbershop</p>`);

const cancellationEmail = (b) => emailBase(`
<div class="card">
  <h2>Marcação <span style="color:#fc814a">Cancelada</span></h2>
  <p style="color:#666;font-size:13px;margin:4px 0 20px">Olá ${b.name}, confirmamos o cancelamento da tua marcação.</p>
  <div class="row"><span class="label">Data</span><span class="value">${fmtDate(b.date)}</span></div>
  <div class="row"><span class="label">Hora</span><span class="value">${b.time}h</span></div>
  <div class="row"><span class="label">Referência</span><span class="value">#${b.id}</span></div>
  <a class="btn" href="${SITE_URL}">Fazer Nova Marcação</a>
</div>`);

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [bookings,   setBookings]   = useState(()=>ls.get("eb_bookings"));
  const [blockedDays,setBlocked]    = useState(()=>ls.get("eb_blocked"));
  const [reviews,    setReviews]    = useState(()=>ls.get("eb_reviews"));
  const [adminAuth,  setAdminAuth]  = useState(false);

  // Parse URL params for email action links
  const [urlAction, setUrlAction] = useState(null);
  useEffect(()=>{
    const p = new URLSearchParams(window.location.search);
    if(p.get("manage"))  setUrlAction({type:"manage",  id:p.get("manage"),  token:p.get("token")});
    if(p.get("cancel"))  setUrlAction({type:"cancel",  id:p.get("cancel"),  token:p.get("token")});
    if(p.get("review"))  setUrlAction({type:"review",  id:p.get("review"),  token:p.get("token")});
  },[]);

  const [page, setPage] = useState("home");
  const navTo = (p) => { setPage(p); window.history.replaceState({},"","/"); setUrlAction(null); };

  // Bookings
  const addBooking = async (b) => {
    const token = genId();
    const bk = { ...b, id:genId(), token, status:"confirmed", createdAt:new Date().toISOString(), reviewSent:false };
    const next = [...bookings, bk];
    setBookings(next); ls.set("eb_bookings",next);
    // Send confirmation email
    if(bk.email) {
      await sendEmail({ to:bk.email, subject:"✂️ Marcação Confirmada — Exclusivo Barbershop", html:confirmationEmail(bk) });
    }
    // Schedule review email 1h after appointment (stored for polling)
    scheduleReviewEmail(bk, next);
    return bk;
  };

  const updateBooking = (id, patch, skipEmail=false) => {
    const next = bookings.map(b=>b.id===id?{...b,...patch}:b);
    setBookings(next); ls.set("eb_bookings",next);
    if(!skipEmail && patch.status==="cancelled") {
      const bk = next.find(b=>b.id===id);
      if(bk?.email) sendEmail({ to:bk.email, subject:"Marcação Cancelada — Exclusivo Barbershop", html:cancellationEmail(bk) });
    }
    return next;
  };

  // Poll every 60s to check if review emails should be sent
  const scheduleReviewEmail = (bk, allBookings) => {
    // Store appointment datetime for review scheduling
    const apptMs = new Date(`${bk.date}T${bk.time}:00`).getTime() + 60*60*1000; // +1h
    ls.set(`eb_review_at_${bk.id}`, apptMs);
  };

  useEffect(()=>{
    const check = async () => {
      const now = Date.now();
      const updated = [...bookings];
      let changed = false;
      for(const bk of updated) {
        if(bk.status!=="confirmed"||bk.reviewSent||!bk.email) continue;
        const at = ls.get(`eb_review_at_${bk.id}`, 0);
        if(at && now >= at) {
          await sendEmail({ to:bk.email, subject:"Como foi o teu corte? ⭐ — Exclusivo Barbershop", html:reviewEmail(bk) });
          bk.reviewSent = true; changed = true;
        }
      }
      if(changed){ setBookings([...updated]); ls.set("eb_bookings",updated); }
    };
    check();
    const t = setInterval(check, 60000);
    return ()=>clearInterval(t);
  },[bookings]);

  // Blocks
  const addBlock    = (e) => { const n=[...blockedDays,{...e,id:genId()}]; setBlocked(n); ls.set("eb_blocked",n); };
  const removeBlock = (id) => { const n=blockedDays.filter(b=>b.id!==id); setBlocked(n); ls.set("eb_blocked",n); };
  const toggleDayBlock = (date) => {
    if(isDayFullyBlocked(blockedDays,date)){ const n=blockedDays.filter(b=>!(b.date===date&&b.type==="day")); setBlocked(n); ls.set("eb_blocked",n); }
    else addBlock({date,type:"day",reason:"Bloqueado pelo admin"});
  };

  // Reviews
  const addReview = (r) => { const n=[...reviews,{...r,id:genId(),createdAt:new Date().toISOString()}]; setReviews(n); ls.set("eb_reviews",n); };

  // URL action handler
  if(urlAction) {
    const bk = bookings.find(b=>b.id===urlAction.id&&b.token===urlAction.token);
    if(!bk) return <InvalidLink onBack={()=>{ setUrlAction(null); setPage("home"); }}/>;
    if(urlAction.type==="cancel") return <CancelFromEmail booking={bk} updateBooking={updateBooking} onDone={()=>navTo("home")}/>;
    if(urlAction.type==="manage") return <ManageFromEmail booking={bk} updateBooking={updateBooking} onDone={()=>navTo("home")}/>;
    if(urlAction.type==="review") return <ReviewFromEmail booking={bk} reviews={reviews} addReview={addReview} onDone={()=>navTo("home")}/>;
  }

  const avgRating = reviews.length?(reviews.reduce((s,r)=>s+r.stars,0)/reviews.length).toFixed(1):null;

  return (
    <div style={{fontFamily:"'Georgia',serif",background:"#0a0a0a",minHeight:"100vh",color:"#f0e8d8"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lato:wght@300;400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{-webkit-text-size-adjust:100%}
        h1,h2,h3,.serif{font-family:'Playfair Display',Georgia,serif}
        p,span,div,button,input,select,textarea,label{font-family:'Lato',sans-serif}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes shimmer{0%,100%{opacity:.5}50%{opacity:1}}
        @keyframes pulse{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(1.08);opacity:1}}
        .fade-up{animation:fadeUp .4s ease forwards}
        .btn-gold{background:linear-gradient(135deg,#c9a84c,#e8c96a);color:#0a0a0a;border:none;border-radius:8px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;transition:all .2s;-webkit-tap-highlight-color:transparent}
        .btn-gold:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(201,168,76,.4)}
        .btn-gold:active{transform:scale(.97)}
        .btn-gold:disabled{opacity:.3;pointer-events:none}
        .btn-outline{background:transparent;border:1px solid #c9a84c;color:#c9a84c;border-radius:8px;font-weight:600;letter-spacing:1px;cursor:pointer;transition:all .2s;-webkit-tap-highlight-color:transparent}
        .btn-outline:hover{background:rgba(201,168,76,.1)}
        .btn-outline:active{transform:scale(.97)}
        .btn-danger{background:transparent;border:1px solid rgba(252,129,74,.4);color:#fc814a;border-radius:8px;font-weight:700;cursor:pointer;transition:all .2s;-webkit-tap-highlight-color:transparent}
        .btn-danger:hover{background:rgba(252,129,74,.1)}
        input,select,textarea{background:#161616;border:1px solid #252525;color:#f0e8d8;border-radius:8px;padding:12px 14px;width:100%;font-size:16px;outline:none;transition:border .2s;-webkit-appearance:none;appearance:none}
        input:focus,select:focus,textarea:focus{border-color:#c9a84c}
        input::placeholder,textarea::placeholder{color:#3a3a3a}
        select option{background:#161616}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#111}::-webkit-scrollbar-thumb{background:#252525;border-radius:2px}
        .nav-link{cursor:pointer;letter-spacing:1.5px;font-size:10px;text-transform:uppercase;transition:color .2s;color:#555;font-weight:700;display:flex;align-items:center;gap:5px;-webkit-tap-highlight-color:transparent}
        .nav-link:hover,.nav-link.active{color:#c9a84c}
        .svc-card{transition:all .2s;cursor:pointer;-webkit-tap-highlight-color:transparent}
        .svc-card:hover,.svc-card.selected{border-color:#c9a84c !important;background:rgba(201,168,76,.05) !important}
        .hour-chip{transition:all .15s;cursor:pointer;-webkit-tap-highlight-color:transparent}
        .hour-chip:active{transform:scale(.95)}
        .cal-cell{border-radius:8px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center;aspect-ratio:1;font-size:12px;font-weight:600;-webkit-tap-highlight-color:transparent}
        .cal-cell:active{background:rgba(201,168,76,.2)!important}
        .chat-msg{animation:fadeUp .3s ease}
        .dot{width:7px;height:7px;border-radius:50%;background:#c9a84c;animation:shimmer 1.2s infinite}
        .dot:nth-child(2){animation-delay:.2s}.dot:nth-child(3){animation-delay:.4s}
        .tag-confirmed{background:rgba(72,187,120,.1);color:#68d391;border:1px solid rgba(72,187,120,.22)}
        .tag-cancelled{background:rgba(252,129,74,.1);color:#fc814a;border:1px solid rgba(252,129,74,.22)}
        .divider{width:48px;height:2px;background:linear-gradient(90deg,#c9a84c,#e8c96a);margin:0 auto 24px}
        .sched-row:hover{background:rgba(201,168,76,.02)!important}

        /* ── DESKTOP NAV (hidden on mobile) ── */
        .nav-desktop{display:flex;gap:24;align-items:center}
        /* ── MOBILE BOTTOM TAB BAR ── */
        .nav-mobile{display:none}
        .page-content{padding-bottom:0}

        /* ── RESPONSIVE ── */
        @media(max-width:768px){
          .nav-desktop{display:none !important}
          .nav-mobile{display:flex !important;position:fixed;bottom:0;left:0;right:0;z-index:100;background:rgba(10,10,10,.97);border-top:1px solid #1e1e1e;backdrop-filter:blur(12px);height:62px;align-items:stretch}
          .nav-mobile-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;-webkit-tap-highlight-color:transparent;border:none;background:none;color:#555;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;transition:color .15s;padding:0}
          .nav-mobile-item.active{color:#c9a84c}
          .page-content{padding-bottom:62px !important}

          /* Info grid 1 col */
          .info-grid{grid-template-columns:1fr !important;gap:32px !important}
          /* Services grid 1 col */
          .services-grid{grid-template-columns:1fr !important}
          /* Admin blocked grid */
          .blocked-grid{grid-template-columns:1fr !important}
          /* Schedule table */
          .sched-table{display:none !important}
          .sched-cards{display:flex !important}
          /* Bookings list */
          .booking-row{flex-direction:column !important;gap:10px !important}
          .booking-actions{width:100% !important;flex-direction:row !important;justify-content:flex-end !important}
          /* Stats grid */
          .stats-grid{grid-template-columns:repeat(3,1fr) !important}
          /* Step contact grid */
          .contact-grid{grid-template-columns:1fr !important}
        }
        @media(max-width:480px){
          .stats-grid{grid-template-columns:repeat(2,1fr) !important}
          .hour-grid{grid-template-columns:repeat(4,1fr) !important}
          .reviews-grid{grid-template-columns:1fr !important}
        }
      `}</style>
      <Nav page={page} setPage={setPage}/>
      {page==="home"    && <HomePage    setPage={setPage} reviews={reviews} avgRating={avgRating}/>}
      {page==="book"    && <BookPage    addBooking={addBooking} blockedDays={blockedDays} setPage={setPage}/>}
      {page==="chat"    && <ChatPage/>}
      {page==="admin"   && <AdminPage   bookings={bookings} updateBooking={updateBooking} blockedDays={blockedDays} addBlock={addBlock} removeBlock={removeBlock} toggleDayBlock={toggleDayBlock} reviews={reviews} auth={adminAuth} setAuth={setAdminAuth}/>}
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({page,setPage}) {
  const tabs = [["home","Início","house"],["book","Marcar","calendar"],["chat","Assistente","message"],["admin","Gestão","lock"]];
  return (
    <>
      {/* Desktop top nav */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(10,10,10,.96)",borderBottom:"1px solid #181818",backdropFilter:"blur(12px)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 24px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div onClick={()=>setPage("home")} style={{cursor:"pointer"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:900,letterSpacing:3,color:"#f0e8d8"}}>EXCLUSIVO</div>
            <div style={{fontSize:8,letterSpacing:5,color:"#c9a84c",fontWeight:700}}>BARBERSHOP</div>
          </div>
          <div className="nav-desktop" style={{display:"flex",gap:24,alignItems:"center"}}>
            {tabs.map(([id,label,icon])=>(
              <span key={id} className={`nav-link${page===id?" active":""}`} onClick={()=>setPage(id)}>
                <SFIcon name={icon} size={13} color={page===id?"#c9a84c":"#555"}/>{label}
              </span>
            ))}
          </div>
        </div>
      </nav>
      {/* Mobile bottom tab bar */}
      <div className="nav-mobile" style={{display:"none"}}>
        {tabs.map(([id,label,icon])=>(
          <button key={id} className={`nav-mobile-item${page===id?" active":""}`} onClick={()=>setPage(id)}>
            <SFIcon name={icon} size={20} color={page===id?"#c9a84c":"#555"}/>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function HomePage({setPage,reviews,avgRating}) {
  const visible = reviews.filter(r=>r.approved!==false);
  return (
    <div className="page-content" style={{paddingTop:64}}>
      <div style={{position:"relative",minHeight:"92vh",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",background:"linear-gradient(160deg,#0a0a0a 0%,#111 50%,#0f0d08 100%)"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 80px,rgba(201,168,76,.022) 80px,rgba(201,168,76,.022) 81px),repeating-linear-gradient(90deg,transparent,transparent 80px,rgba(201,168,76,.022) 80px,rgba(201,168,76,.022) 81px)"}}/>
        <div style={{position:"absolute",top:"10%",right:"5%",width:380,height:380,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,168,76,.05) 0%,transparent 70%)"}}/>
        <div className="fade-up" style={{textAlign:"center",position:"relative",padding:"0 20px"}}>
          <div style={{fontSize:10,letterSpacing:6,color:"#c9a84c",fontWeight:700,marginBottom:20}}>SANTIAGO DO CACÉM</div>
          <h1 className="serif" style={{fontSize:"clamp(44px,10vw,96px)",fontWeight:900,lineHeight:.9,marginBottom:28,color:"#f0e8d8"}}>
            EXCLUSIVO<br/><span style={{color:"#c9a84c"}}>BARBER</span><br/>SHOP
          </h1>
          <div style={{width:72,height:1,background:"linear-gradient(90deg,transparent,#c9a84c,transparent)",margin:"0 auto 28px"}}/>
          <p style={{color:"#666",fontSize:15,letterSpacing:2,margin:"0 auto 40px",maxWidth:300,lineHeight:1.9}}>Arte e precisão ao serviço do teu estilo</p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-gold" onClick={()=>setPage("book")} style={{padding:"16px 36px",fontSize:12,flex:"1 1 auto",maxWidth:200}}>Marcar Agora</button>
            <button className="btn-outline" onClick={()=>setPage("chat")} style={{padding:"16px 28px",fontSize:12,flex:"1 1 auto",maxWidth:200}}>Falar Connosco</button>
          </div>
          <div style={{marginTop:44,display:"flex",gap:32,justifyContent:"center",flexWrap:"wrap"}}>
            {[[avgRating?`${avgRating} ★`:"5.0 ★", visible.length>0?`${visible.length} avaliações`:"Google Reviews"],["500+","Clientes"],["Santiago","do Cacém"]].map(([v,l],i)=>(
              <div key={i} style={{textAlign:"center"}}>
                <div className="serif" style={{fontSize:20,color:"#c9a84c",fontWeight:700}}>{v}</div>
                <div style={{fontSize:10,color:"#444",letterSpacing:1}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div style={{background:"#0d0d0d",padding:"60px 16px"}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:44}}>
            <div style={{fontSize:10,letterSpacing:5,color:"#c9a84c",fontWeight:700,marginBottom:14}}>O QUE FAZEMOS</div>
            <h2 className="serif" style={{fontSize:34,marginBottom:16}}>Serviços</h2>
            <div className="divider"/>
          </div>
          <div className="services-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:2}}>
            {SERVICES.map(s=>(
              <div key={s.id} style={{background:"#111",border:"1px solid #1a1a1a",padding:"24px 20px"}}>
                <div style={{width:40,height:40,borderRadius:10,background:"rgba(201,168,76,.08)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:14}}>
                  <SFIcon name={s.iconName} size={20} color="#c9a84c"/>
                </div>
                <div className="serif" style={{fontSize:18,marginBottom:5}}>{s.name}</div>
                <div style={{color:"#444",fontSize:12,marginBottom:12,display:"flex",gap:5,alignItems:"center"}}>
                  <SFIcon name="clock" size={11} color="#444"/>{s.duration} min
                </div>
                <div className="serif" style={{color:"#c9a84c",fontSize:22,fontWeight:700}}>{s.price}€</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews strip */}
      {visible.length>0 && (
        <div style={{background:"#0a0a0a",padding:"52px 16px",borderTop:"1px solid #121212"}}>
          <div style={{maxWidth:1000,margin:"0 auto"}}>
            <div style={{textAlign:"center",marginBottom:32}}>
              <div style={{fontSize:10,letterSpacing:5,color:"#c9a84c",fontWeight:700,marginBottom:10}}>O QUE DIZEM DE NÓS</div>
              <h2 className="serif" style={{fontSize:30}}>Avaliações</h2>
            </div>
            <div className="reviews-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:12}}>
              {[...visible].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,3).map(r=>(
                <div key={r.id} style={{background:"#111",border:"1px solid #1a1a1a",borderRadius:10,padding:"18px"}}>
                  <div style={{display:"flex",gap:3,marginBottom:10}}>
                    {[1,2,3,4,5].map(s=><SFIcon key={s} name="star" size={14} color={s<=r.stars?"#c9a84c":"#2a2a2a"}/>)}
                  </div>
                  <div style={{fontSize:13,color:"#888",fontStyle:"italic",lineHeight:1.6,marginBottom:10}}>"{r.comment||"Excelente serviço!"}"</div>
                  <div style={{fontSize:12,color:"#555"}}>{r.name} · {fmtShort(r.date)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Info */}
      <div style={{background:"#0a0a0a",padding:"60px 16px",borderTop:"1px solid #121212"}}>
        <div style={{maxWidth:880,margin:"0 auto"}}>
          <div className="info-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:52}}>
            <div>
              <div style={{fontSize:10,letterSpacing:5,color:"#c9a84c",fontWeight:700,marginBottom:14}}>ONDE ESTAMOS</div>
              <h3 className="serif" style={{fontSize:24,marginBottom:20}}>Localização</h3>
              {[[<SFIcon name="location" size={15} color="#c9a84c"/>,INFO.address],[<SFIcon name="phone" size={15} color="#c9a84c"/>,INFO.phone]].map(([icon,txt],i)=>(
                <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",color:"#777",fontSize:14,lineHeight:1.6,marginBottom:14}}>
                  <span style={{flexShrink:0,marginTop:2}}>{icon}</span>{txt}
                </div>
              ))}
            </div>
            <div>
              <div style={{fontSize:10,letterSpacing:5,color:"#c9a84c",fontWeight:700,marginBottom:14}}>HORÁRIO</div>
              <h3 className="serif" style={{fontSize:24,marginBottom:20}}>Quando Abrimos</h3>
              {Object.entries(INFO.hours).map(([d,h])=>(
                <div key={d} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #121212",fontSize:13}}>
                  <span style={{color:"#555"}}>{d}</span>
                  <span style={{color:h==="Fechado"?"#fc814a":"#c9a84c",fontWeight:600}}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{background:"linear-gradient(135deg,#110e00,#0a0800)",padding:"64px 16px",textAlign:"center",borderTop:"1px solid #1a1500"}}>
        <div style={{fontSize:10,letterSpacing:5,color:"#c9a84c",fontWeight:700,marginBottom:18}}>PRONTO PARA UM NOVO LOOK?</div>
        <h2 className="serif" style={{fontSize:"clamp(28px,6vw,38px)",marginBottom:14}}>Marca a Tua Vez</h2>
        <p style={{color:"#555",marginBottom:36,fontSize:14}}>Rápido, fácil e sem espera</p>
        <button className="btn-gold" onClick={()=>setPage("book")} style={{padding:"17px 48px",fontSize:12}}>Marcar Agora</button>
      </div>
      <footer style={{background:"#050505",padding:"20px 16px",textAlign:"center",color:"#222",fontSize:12}}>
        © 2024 Exclusivo Barbershop · Santiago do Cacém · {INFO.phone}
      </footer>
    </div>
  );
}

// ─── BOOK ─────────────────────────────────────────────────────────────────────
function BookPage({addBooking, blockedDays, setPage}) {
  const [step,setStep]     = useState(1);
  const [svcs,setSvcs]     = useState([]);
  const [date,setDate]     = useState("");
  const [time,setTime]     = useState("");
  const [name,setName]     = useState("");
  const [phone,setPhone]   = useState("");
  const [email,setEmail]   = useState("");
  const [notes,setNotes]   = useState("");
  const [confirmed,setConf]= useState(null);
  const [sending,setSending]= useState(false);

  const now = new Date();
  const [calY,setCalY] = useState(now.getFullYear());
  const [calM,setCalM] = useState(now.getMonth());

  const isBlocked = d => isDayFullyBlocked(blockedDays,d);
  const isSunday  = d => getDOW(d)===0;
  const isSat     = d => getDOW(d)===6;
  const isPast    = d => d<todayStr();
  const getHours  = d => { const all=isSat(d)?HOURS_SATURDAY:HOURS_WEEKDAY; const bh=getBlockedHours(blockedDays,d); return all.filter(h=>!bh.has(h)); };

  const firstDay    = new Date(calY,calM,1).getDay();
  const daysInMonth = new Date(calY,calM+1,0).getDate();
  const monthName   = new Date(calY,calM,1).toLocaleDateString("pt-PT",{month:"long",year:"numeric"});
  const ds          = day=>`${calY}-${pad(calM+1)}-${pad(day)}`;
  const prevM = ()=>{ if(calM===0){setCalM(11);setCalY(y=>y-1);}else setCalM(m=>m-1); setDate("");setTime(""); };
  const nextM = ()=>{ if(calM===11){setCalM(0);setCalY(y=>y+1);}else setCalM(m=>m+1); setDate("");setTime(""); };

  const toggleSvc  = id => setSvcs(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const selObjs    = SERVICES.filter(s=>svcs.includes(s.id));
  const totalPrice = selObjs.reduce((a,s)=>a+s.price,0);
  const totalDur   = selObjs.reduce((a,s)=>a+s.duration,0);

  const submit = async () => {
    setSending(true);
    const bk = await addBooking({ services:selObjs.map(s=>s.id), serviceNames:selObjs.map(s=>s.name), servicePrice:totalPrice, serviceDuration:totalDur, date, time, name, phone, email, notes:notes.trim() });
    setConf(bk); setStep(4); setSending(false);
  };

  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a"}}>
      <div style={{maxWidth:580,margin:"0 auto",padding:"40px 16px"}}>

        {step<4&&(
          <div style={{display:"flex",alignItems:"center",marginBottom:44}}>
            {[1,2,3].map((s,i)=>(
              <div key={s} style={{display:"flex",alignItems:"center",flex:1}}>
                <div style={{width:30,height:30,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,flexShrink:0,transition:"all .2s",
                  background:step>s?"#c9a84c":"transparent",border:`2px solid ${step>=s?"#c9a84c":"#252525"}`,
                  color:step>s?"#0a0a0a":step===s?"#c9a84c":"#333"}}>
                  {step>s?<SFIcon name="checkmark" size={13} color="#0a0a0a"/>:s}
                </div>
                {i<2&&<div style={{flex:1,height:1,background:step>s+1?"#c9a84c":"#1a1a1a",transition:"background .3s"}}/>}
              </div>
            ))}
          </div>
        )}

        {/* STEP 1 */}
        {step===1&&(
          <div className="fade-up">
            <div style={{fontSize:10,letterSpacing:4,color:"#c9a84c",fontWeight:700,marginBottom:8}}>PASSO 1 DE 3</div>
            <h2 className="serif" style={{fontSize:30,marginBottom:6}}>Escolhe os Serviços</h2>
            <p style={{color:"#555",fontSize:13,marginBottom:22}}>Podes selecionar mais do que um</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {SERVICES.map(s=>{
                const sel=svcs.includes(s.id);
                return(
                  <div key={s.id} className={`svc-card${sel?" selected":""}`} onClick={()=>toggleSvc(s.id)}
                    style={{border:`1px solid ${sel?"#c9a84c":"#1e1e1e"}`,borderRadius:10,padding:"16px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",background:sel?"rgba(201,168,76,.05)":"#111"}}>
                    <div style={{display:"flex",gap:14,alignItems:"center"}}>
                      <div style={{width:40,height:40,borderRadius:10,background:sel?"rgba(201,168,76,.15)":"rgba(201,168,76,.07)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <SFIcon name={s.iconName} size={20} color={sel?"#e8c96a":"#c9a84c"}/>
                      </div>
                      <div>
                        <div className="serif" style={{fontSize:16,marginBottom:2}}>{s.name}</div>
                        <div style={{color:"#444",fontSize:12,display:"flex",gap:4,alignItems:"center"}}><SFIcon name="clock" size={11} color="#444"/>{s.duration} min</div>
                      </div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <div className="serif" style={{color:"#c9a84c",fontSize:18,fontWeight:700}}>{s.price}€</div>
                      <div style={{width:22,height:22,borderRadius:6,border:`2px solid ${sel?"#c9a84c":"#333"}`,background:sel?"#c9a84c":"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>
                        {sel&&<SFIcon name="checkmark" size={12} color="#0a0a0a"/>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {svcs.length>0&&(
              <div style={{marginTop:14,background:"rgba(201,168,76,.07)",border:"1px solid rgba(201,168,76,.2)",borderRadius:8,padding:"12px 18px",display:"flex",justifyContent:"space-between"}}>
                <span style={{color:"#aaa",fontSize:13}}>{svcs.length} serviço{svcs.length>1?"s":""} · {totalDur} min</span>
                <span className="serif" style={{color:"#c9a84c",fontSize:18,fontWeight:700}}>{totalPrice}€</span>
              </div>
            )}
            <button className="btn-gold" disabled={!svcs.length} onClick={()=>setStep(2)} style={{width:"100%",padding:15,marginTop:14,fontSize:12}}>Continuar →</button>
          </div>
        )}

        {/* STEP 2 */}
        {step===2&&(
          <div className="fade-up">
            <div style={{fontSize:10,letterSpacing:4,color:"#c9a84c",fontWeight:700,marginBottom:8}}>PASSO 2 DE 3</div>
            <h2 className="serif" style={{fontSize:30,marginBottom:20}}>Dia e Hora</h2>
            <div style={{background:"rgba(201,168,76,.05)",border:"1px solid rgba(201,168,76,.15)",borderRadius:8,padding:"12px 18px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{selObjs.map(s=><span key={s.id} style={{background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.2)",color:"#c9a84c",borderRadius:20,padding:"2px 10px",fontSize:12}}>{s.name}</span>)}</div>
              <span className="serif" style={{color:"#c9a84c",fontWeight:700,fontSize:16,flexShrink:0,marginLeft:12}}>{totalPrice}€</span>
            </div>
            {/* Calendar */}
            <div style={{background:"#111",border:"1px solid #1a1a1a",borderRadius:12,padding:20,marginBottom:18}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
                <button onClick={prevM} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><SFIcon name="chevronLeft" size={18} color="#c9a84c"/></button>
                <div className="serif" style={{fontSize:15,textTransform:"capitalize"}}>{monthName}</div>
                <button onClick={nextM} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><SFIcon name="chevronRight" size={18} color="#c9a84c"/></button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:4}}>
                {["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(d=><div key={d} style={{textAlign:"center",fontSize:9,color:"#383838",fontWeight:700,padding:"3px 0"}}>{d}</div>)}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
                {Array(firstDay===0?6:firstDay-1).fill(null).map((_,i)=><div key={`e${i}`}/>)}
                {Array(daysInMonth).fill(null).map((_,i)=>{
                  const d=ds(i+1),fb=isBlocked(d),sun=isSunday(d),past=isPast(d),sat=isSat(d);
                  const partial=!fb&&!sun&&!past&&getBlockedHours(blockedDays,d).size>0;
                  const unavail=fb||sun||past,sel=date===d;
                  return(
                    <div key={d} className={unavail?"":"cal-cell"} onClick={()=>!unavail&&(setDate(d),setTime(""))}
                      style={{borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",aspectRatio:"1",fontSize:12,fontWeight:600,cursor:unavail?"default":"pointer",position:"relative",
                        background:sel?"#c9a84c":fb?"rgba(252,129,74,.08)":"transparent",
                        color:sel?"#0a0a0a":past||sun?"#252525":fb?"#fc814a":sat?"#c9a84c":"#ccc",
                        border:sel?"none":fb?"1px dashed rgba(252,129,74,.3)":d===todayStr()?"1px solid rgba(201,168,76,.3)":"none"}}>
                      {i+1}
                      {fb&&!sel&&<span style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:3,height:3,borderRadius:"50%",background:"#fc814a"}}/>}
                      {partial&&!sel&&<span style={{position:"absolute",bottom:2,left:"50%",transform:"translateX(-50%)",width:3,height:3,borderRadius:"50%",background:"#e8c96a"}}/>}
                    </div>
                  );
                })}
              </div>
              <div style={{display:"flex",gap:14,marginTop:12,flexWrap:"wrap"}}>
                {[["#252525","Passado"],["#fc814a","Bloqueado"],["#e8c96a","Parcial"],["#c9a84c","Disponível"]].map(([c,l])=>(
                  <div key={l} style={{display:"flex",gap:5,alignItems:"center",fontSize:10,color:"#444"}}>
                    <div style={{width:7,height:7,borderRadius:"50%",background:c}}/>{l}
                  </div>
                ))}
              </div>
            </div>
            {date&&(
              <div style={{marginBottom:18}}>
                <div style={{fontSize:11,letterSpacing:2,color:"#555",marginBottom:12,display:"flex",gap:6,alignItems:"center"}}><SFIcon name="clock" size={12} color="#555"/>HORA — {fmtShort(date)}</div>
                <div className="hour-grid" style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
                  {getHours(date).map(h=>(
                    <div key={h} className="hour-chip" onClick={()=>setTime(h)}
                      style={{padding:"13px 6px",textAlign:"center",borderRadius:8,border:`1px solid ${time===h?"#c9a84c":"#1e1e1e"}`,background:time===h?"rgba(201,168,76,.1)":"#111",color:time===h?"#c9a84c":"#777",fontSize:14,fontWeight:700}}>
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{display:"flex",gap:10}}>
              <button className="btn-outline" onClick={()=>setStep(1)} style={{flex:1,padding:13,fontSize:12}}>← Voltar</button>
              <button className="btn-gold" disabled={!date||!time} onClick={()=>setStep(3)} style={{flex:2,padding:13,fontSize:12}}>Continuar →</button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step===3&&(
          <div className="fade-up">
            <div style={{fontSize:10,letterSpacing:4,color:"#c9a84c",fontWeight:700,marginBottom:8}}>PASSO 3 DE 3</div>
            <h2 className="serif" style={{fontSize:30,marginBottom:22}}>Os Teus Dados</h2>
            <div style={{background:"rgba(201,168,76,.05)",border:"1px solid rgba(201,168,76,.14)",borderRadius:10,padding:"14px 18px",marginBottom:20}}>
              <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:8}}>{selObjs.map(s=><span key={s.id} style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"2px 10px",fontSize:11}}>{s.name}</span>)}</div>
              <div style={{color:"#888",fontSize:13,lineHeight:2}}>
                <div style={{display:"flex",gap:8,alignItems:"center"}}><SFIcon name="calendar" size={13} color="#555"/>{fmtDate(date)}</div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}><SFIcon name="clock" size={13} color="#555"/>às {time}h · <span style={{color:"#c9a84c",fontWeight:700}}>{totalPrice}€</span></div>
              </div>
            </div>
            <div className="contact-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <div>
                <label style={{display:"flex",gap:5,alignItems:"center",fontSize:11,letterSpacing:2,color:"#444",marginBottom:7}}><SFIcon name="person" size={11} color="#444"/>NOME</label>
                <input placeholder="O teu nome" value={name} onChange={e=>setName(e.target.value)}/>
              </div>
              <div>
                <label style={{display:"flex",gap:5,alignItems:"center",fontSize:11,letterSpacing:2,color:"#444",marginBottom:7}}><SFIcon name="phone" size={11} color="#444"/>TELEMÓVEL</label>
                <input placeholder="9XX XXX XXX" value={phone} onChange={e=>setPhone(e.target.value)}/>
              </div>
            </div>
            <div style={{marginBottom:12}}>
              <label style={{display:"flex",gap:5,alignItems:"center",fontSize:11,letterSpacing:2,color:"#444",marginBottom:7}}>
                <SFIcon name="mail" size={11} color="#444"/>EMAIL <span style={{color:"#555",fontSize:10,letterSpacing:0,marginLeft:4}}>(para receber confirmação e avaliação)</span>
              </label>
              <input type="email" placeholder="o.teu@email.com" value={email} onChange={e=>setEmail(e.target.value)}/>
            </div>
            <div style={{marginBottom:24}}>
              <label style={{display:"flex",gap:5,alignItems:"center",fontSize:11,letterSpacing:2,color:"#444",marginBottom:7}}><SFIcon name="note" size={11} color="#444"/>OBSERVAÇÃO <span style={{color:"#333",fontSize:10,letterSpacing:0,marginLeft:4}}>(opcional)</span></label>
              <textarea placeholder="ex: Prefiro cabelo curto nos lados..." value={notes} onChange={e=>setNotes(e.target.value)} rows={3} style={{resize:"none",lineHeight:1.6}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button className="btn-outline" onClick={()=>setStep(2)} style={{flex:1,padding:13,fontSize:12}}>← Voltar</button>
              <button className="btn-gold" disabled={!name||!phone||sending} onClick={submit} style={{flex:2,padding:13,fontSize:12}}>
                {sending?"A enviar...":"Confirmar ✓"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 — Thank you */}
        {step===4&&confirmed&&(
          <ThankYou confirmed={confirmed} onHome={()=>{ setPage("home"); setStep(1); setSvcs([]); setDate(""); setTime(""); setName(""); setPhone(""); setEmail(""); setNotes(""); }}/>
        )}
      </div>
    </div>
  );
}

// ─── THANK YOU ────────────────────────────────────────────────────────────────
function ThankYou({confirmed, onHome}) {
  const [countdown,setCountdown] = useState(6);
  useEffect(()=>{ const t=setInterval(()=>setCountdown(c=>{ if(c<=1){clearInterval(t);onHome();return 0;} return c-1; }),1000); return()=>clearInterval(t); },[]);
  return (
    <div className="fade-up" style={{textAlign:"center",padding:"20px 0"}}>
      <div style={{position:"relative",width:90,height:90,margin:"0 auto 28px"}}>
        <div style={{position:"absolute",inset:0,borderRadius:"50%",background:"rgba(201,168,76,.08)",border:"2px solid rgba(201,168,76,.2)",animation:"pulse 2s ease infinite"}}/>
        <div style={{width:90,height:90,borderRadius:"50%",background:"linear-gradient(135deg,rgba(201,168,76,.12),rgba(232,201,106,.06))",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <SFIcon name="scissors" size={38} color="#c9a84c"/>
        </div>
      </div>
      <div style={{fontSize:10,letterSpacing:6,color:"#c9a84c",fontWeight:700,marginBottom:14}}>MARCAÇÃO CONFIRMADA</div>
      <h2 className="serif" style={{fontSize:34,marginBottom:10,lineHeight:1.2}}>Obrigado pela<br/><span style={{color:"#c9a84c"}}>confiança</span></h2>
      <p style={{color:"#666",fontSize:14,lineHeight:1.8,maxWidth:340,margin:"0 auto 20px"}}>Até {fmtDate(confirmed.date)} às {confirmed.time}h.<br/>Qualquer dúvida liga para <span style={{color:"#c9a84c"}}>{INFO.phone}</span>.</p>
      {confirmed.email&&(
        <div style={{background:"rgba(72,187,120,.06)",border:"1px solid rgba(72,187,120,.2)",borderRadius:10,padding:"12px 20px",maxWidth:360,margin:"0 auto 20px",textAlign:"left"}}>
          <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:4}}>
            <SFIcon name="mail" size={14} color="#68d391"/>
            <span style={{color:"#68d391",fontSize:12,fontWeight:700}}>Email de confirmação enviado</span>
          </div>
          <div style={{color:"#444",fontSize:12}}>Para: <span style={{color:"#aaa"}}>{confirmed.email}</span></div>
          <div style={{color:"#444",fontSize:11,marginTop:4}}>Inclui link para gerir ou cancelar a marcação</div>
        </div>
      )}
      <div style={{display:"inline-block",background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.18)",borderRadius:8,padding:"8px 20px",marginBottom:24}}>
        <span style={{color:"#555",fontSize:11,letterSpacing:2}}>REF </span><span style={{color:"#c9a84c",fontWeight:700,letterSpacing:3}}>#{confirmed.id}</span>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",marginBottom:28}}>
        {confirmed.serviceNames.map((n,i)=><span key={i} style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"4px 14px",fontSize:12}}>{n}</span>)}
      </div>
      <div style={{marginBottom:20}}>
        <svg width={56} height={56} style={{display:"block",margin:"0 auto"}}>
          <circle cx={28} cy={28} r={22} fill="none" stroke="#1e1e1e" strokeWidth={3}/>
          <circle cx={28} cy={28} r={22} fill="none" stroke="#c9a84c" strokeWidth={3}
            strokeDasharray={`${(countdown/6)*138.2} 138.2`} strokeLinecap="round"
            transform="rotate(-90 28 28)" style={{transition:"stroke-dasharray .9s linear"}}/>
          <text x={28} y={33} textAnchor="middle" fill="#c9a84c" fontSize={16} fontWeight={700} fontFamily="'Playfair Display',serif">{countdown}</text>
        </svg>
        <div style={{color:"#333",fontSize:11,marginTop:6,letterSpacing:1}}>A redirecionar…</div>
      </div>
      <button className="btn-outline" onClick={onHome} style={{padding:"12px 32px",fontSize:12}}>Ir para o início</button>
    </div>
  );
}

// ─── EMAIL ACTION PAGES ───────────────────────────────────────────────────────
function InvalidLink({onBack}) {
  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",padding:"0 24px"}}>
        <SFIcon name="xmark" size={48} color="#fc814a"/>
        <h2 className="serif" style={{fontSize:26,marginTop:20,marginBottom:10}}>Link inválido ou expirado</h2>
        <p style={{color:"#555",fontSize:14,marginBottom:28}}>Este link já não é válido. A marcação pode ter sido cancelada.</p>
        <button className="btn-gold" onClick={onBack} style={{padding:"14px 32px",fontSize:12}}>Voltar ao início</button>
      </div>
    </div>
  );
}

function CancelFromEmail({booking, updateBooking, onDone}) {
  const [done,setDone] = useState(false);
  const cancel = () => { updateBooking(booking.id,{status:"cancelled"}); setDone(true); };
  if(done) return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",padding:"0 24px",maxWidth:400}}>
        <SFIcon name="checkmark" size={48} color="#68d391"/>
        <h2 className="serif" style={{fontSize:26,marginTop:20,marginBottom:10}}>Marcação cancelada</h2>
        <p style={{color:"#555",fontSize:14,marginBottom:28}}>A tua marcação foi cancelada. Esperamos ver-te em breve!</p>
        <button className="btn-gold" onClick={onDone} style={{padding:"14px 32px",fontSize:12}}>Fazer nova marcação</button>
      </div>
    </div>
  );
  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:480,width:"100%",padding:"0 24px"}}>
        <div className="fade-up" style={{background:"#111",border:"1px solid #1a1a1a",borderRadius:12,padding:"32px"}}>
          <h2 className="serif" style={{fontSize:26,marginBottom:20}}>Cancelar Marcação</h2>
          <div style={{background:"rgba(252,129,74,.06)",border:"1px solid rgba(252,129,74,.18)",borderRadius:8,padding:"16px",marginBottom:20}}>
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:10}}>{(booking.serviceNames||[booking.serviceName]).map((n,i)=><span key={i} style={{background:"rgba(252,129,74,.1)",border:"1px solid rgba(252,129,74,.2)",color:"#fc814a",borderRadius:20,padding:"2px 10px",fontSize:12}}>{n}</span>)}</div>
            {[["Data",fmtDate(booking.date)],["Hora",`${booking.time}h`],["Nome",booking.name]].map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #1a1a1a",fontSize:13}}>
                <span style={{color:"#444"}}>{k}</span><span style={{color:"#f0e8d8"}}>{v}</span>
              </div>
            ))}
          </div>
          <p style={{color:"#666",fontSize:13,marginBottom:24,lineHeight:1.7}}>Tens a certeza que queres cancelar esta marcação? Esta ação não pode ser revertida.</p>
          <div style={{display:"flex",gap:10}}>
            <button className="btn-outline" onClick={onDone} style={{flex:1,padding:13,fontSize:12}}>← Voltar</button>
            <button className="btn-danger" onClick={cancel} style={{flex:2,padding:13,fontSize:12}}>Confirmar Cancelamento</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ManageFromEmail({booking, updateBooking, onDone}) {
  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:480,width:"100%",padding:"0 24px"}}>
        <div className="fade-up" style={{background:"#111",border:"1px solid #1a1a1a",borderRadius:12,padding:"32px"}}>
          <h2 className="serif" style={{fontSize:26,marginBottom:6}}>A Tua Marcação</h2>
          <div style={{color:"#c9a84c",fontSize:12,letterSpacing:2,marginBottom:20}}>REF #{booking.id}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:16}}>{(booking.serviceNames||[booking.serviceName]).map((n,i)=><span key={i} style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"2px 10px",fontSize:12}}>{n}</span>)}</div>
          {[["Data",fmtDate(booking.date)],["Hora",`${booking.time}h`],["Nome",booking.name],["Total",`${booking.servicePrice}€`]].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #141414",fontSize:14}}>
              <span style={{color:"#444"}}>{k}</span><span style={{color:"#f0e8d8",fontWeight:600}}>{v}</span>
            </div>
          ))}
          {booking.notes&&<div style={{marginTop:12,padding:"10px 12px",background:"rgba(201,168,76,.04)",border:"1px solid rgba(201,168,76,.1)",borderRadius:6}}>
            <div style={{fontSize:11,color:"#555",marginBottom:3}}>Observação</div>
            <div style={{fontSize:13,color:"#888",fontStyle:"italic"}}>{booking.notes}</div>
          </div>}
          <div style={{marginTop:24,display:"flex",gap:10}}>
            <button className="btn-outline" onClick={onDone} style={{flex:1,padding:13,fontSize:12}}>← Início</button>
            <button className="btn-danger" onClick={()=>{ updateBooking(booking.id,{status:"cancelled"}); onDone(); }} style={{flex:2,padding:13,fontSize:12}}>Cancelar Marcação</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewFromEmail({booking, reviews, addReview, onDone}) {
  const [stars,setStars]     = useState(0);
  const [hover,setHover]     = useState(0);
  const [comment,setComment] = useState("");
  const [submitted,setSubmit]= useState(false);
  const alreadyDone = reviews.some(r=>r.bookingId===booking.id);

  const submit = () => {
    if(!stars) return;
    addReview({bookingId:booking.id, name:booking.name, date:booking.date, stars, comment:comment.trim()});
    setSubmit(true);
  };

  if(alreadyDone||submitted) return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{textAlign:"center",padding:"0 24px",maxWidth:400}}>
        <div style={{display:"flex",gap:4,justifyContent:"center",marginBottom:20}}>
          {[1,2,3,4,5].map(s=><SFIcon key={s} name="star" size={28} color={s<=stars?"#c9a84c":"#2a2a2a"}/>)}
        </div>
        <h2 className="serif" style={{fontSize:26,marginBottom:10}}>{alreadyDone&&!submitted?"Já avaliaste este corte":"Obrigado pela avaliação!"}</h2>
        <p style={{color:"#555",fontSize:14,marginBottom:28}}>O teu feedback é muito importante para nós.</p>
        <button className="btn-gold" onClick={onDone} style={{padding:"14px 32px",fontSize:12}}>Voltar ao início</button>
      </div>
    </div>
  );

  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:480,width:"100%",padding:"0 24px"}}>
        <div className="fade-up" style={{background:"#111",border:"1px solid #1a1a1a",borderRadius:12,padding:"32px"}}>
          <h2 className="serif" style={{fontSize:26,marginBottom:6}}>Como foi o teu corte? ✂️</h2>
          <div style={{color:"#555",fontSize:13,marginBottom:24}}>Olá {booking.name}, conta-nos a tua experiência!</div>
          <div style={{marginBottom:24}}>
            <label style={{fontSize:11,color:"#444",letterSpacing:2,display:"block",marginBottom:14}}>CLASSIFICAÇÃO</label>
            <div style={{display:"flex",gap:10}}>
              {[1,2,3,4,5].map(s=>(
                <div key={s} onClick={()=>setStars(s)} onMouseEnter={()=>setHover(s)} onMouseLeave={()=>setHover(0)}
                  style={{cursor:"pointer",transition:"transform .15s",transform:(hover||stars)>=s?"scale(1.25)":"scale(1)"}}>
                  <SFIcon name="star" size={36} color={(hover||stars)>=s?"#c9a84c":"#2a2a2a"}/>
                </div>
              ))}
              {stars>0&&<span style={{color:"#c9a84c",fontSize:13,alignSelf:"center",marginLeft:8}}>{["","Mau","Fraco","Razoável","Bom","Excelente"][stars]}</span>}
            </div>
          </div>
          <div style={{marginBottom:24}}>
            <label style={{fontSize:11,color:"#444",letterSpacing:2,display:"block",marginBottom:8}}>COMENTÁRIO <span style={{color:"#333",letterSpacing:0}}>(opcional)</span></label>
            <textarea placeholder="Partilha a tua experiência..." value={comment} onChange={e=>setComment(e.target.value)} rows={3} style={{resize:"none",lineHeight:1.6}}/>
          </div>
          <button className="btn-gold" disabled={!stars} onClick={submit} style={{width:"100%",padding:14,fontSize:12}}>Enviar Avaliação</button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function AdminPage({bookings,updateBooking,blockedDays,addBlock,removeBlock,toggleDayBlock,reviews,auth,setAuth}) {
  const [pass,setPass]   = useState("");
  const [tab,setTab]     = useState("schedule");
  const [filter,setFilter] = useState("all");
  const [search,setSearch] = useState("");
  const [schedDate,setSchedDate] = useState(todayStr());
  const [bDate,setBDate] = useState("");
  const [bType,setBType] = useState("day");
  const [bSelH,setBSelH] = useState([]);
  const [bFrom,setBFrom] = useState("09:00");
  const [bTo,setBTo]     = useState("12:00");
  const [bReason,setBR]  = useState("");
  const now = new Date();
  const [calY,setCalY]   = useState(now.getFullYear());
  const [calM,setCalM]   = useState(now.getMonth());

  if(!auth) return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div className="fade-up" style={{width:"100%",maxWidth:340,padding:24}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{width:60,height:60,borderRadius:16,background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
            <SFIcon name="lock" size={26} color="#c9a84c"/>
          </div>
          <h2 className="serif" style={{fontSize:26}}>Painel de Gestão</h2>
          <p style={{color:"#444",fontSize:13,marginTop:6}}>Exclusivo Barbershop</p>
        </div>
        <input type="password" placeholder="Palavra-passe" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&pass===ADMIN_PASS&&setAuth(true)} style={{marginBottom:10}}/>
        <button className="btn-gold" onClick={()=>pass===ADMIN_PASS?setAuth(true):alert("Incorreta")} style={{width:"100%",padding:14,fontSize:12}}>Entrar</button>
        <p style={{color:"#2a2a2a",fontSize:11,textAlign:"center",marginTop:12}}>Demo: exclusivo2024</p>
      </div>
    </div>
  );

  const firstDay    = new Date(calY,calM,1).getDay();
  const daysInMonth = new Date(calY,calM+1,0).getDate();
  const monthName   = new Date(calY,calM,1).toLocaleDateString("pt-PT",{month:"long",year:"numeric"});
  const ds          = day=>`${calY}-${pad(calM+1)}-${pad(day)}`;
  const prevM = ()=>{ if(calM===0){setCalM(11);setCalY(y=>y-1);}else setCalM(m=>m-1); };
  const nextM = ()=>{ if(calM===11){setCalM(0);setCalY(y=>y+1);}else setCalM(m=>m+1); };

  const allFiltered = bookings.filter(b=>{
    if(filter!=="all"&&b.status!==filter) return false;
    if(search){ const q=search.toLowerCase(); if(!b.name.toLowerCase().includes(q)&&!b.phone.includes(q)&&!(b.email||"").toLowerCase().includes(q)) return false; }
    return true;
  }).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));

  const SCHED_HOURS = getDOW(schedDate)===6?HOURS_SATURDAY:HOURS_WEEKDAY;
  const schedRows = SCHED_HOURS.map(h=>({ hour:h, booking:bookings.find(b=>b.date===schedDate&&b.time===h&&b.status==="confirmed")||null }));
  const schedBlocked = isDayFullyBlocked(blockedDays,schedDate)||getDOW(schedDate)===0;

  const stats = {
    total:    bookings.length,
    confirmed:bookings.filter(b=>b.status==="confirmed").length,
    cancelled:bookings.filter(b=>b.status==="cancelled").length,
    revenue:  bookings.filter(b=>b.status==="confirmed").reduce((s,b)=>s+b.servicePrice,0),
    reviews:  reviews.length,
  };

  const addBlockFn = () => {
    if(!bDate) return;
    if(bType==="day")   addBlock({date:bDate,type:"day",reason:bReason||"Indisponível"});
    if(bType==="hours"&&bSelH.length) addBlock({date:bDate,type:"hours",hours:[...bSelH],reason:bReason||"Horas bloqueadas"});
    if(bType==="range"&&bFrom<=bTo)   addBlock({date:bDate,type:"range",from:bFrom,to:bTo,reason:bReason||"Intervalo bloqueado"});
    setBDate("");setBSelH([]);setBR("");setBFrom("09:00");setBTo("12:00");
  };
  const toggleSelH = h => setBSelH(p=>p.includes(h)?p.filter(x=>x!==h):[...p,h]);

  const avgR = reviews.length?(reviews.reduce((s,r)=>s+r.stars,0)/reviews.length).toFixed(1):null;

  return (
    <div className="page-content" style={{paddingTop:64,minHeight:"100vh",background:"#0a0a0a"}}>
      <div style={{maxWidth:1060,margin:"0 auto",padding:"28px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:28,flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:10,letterSpacing:4,color:"#c9a84c",fontWeight:700,marginBottom:8}}>PAINEL DE GESTÃO</div>
            <h2 className="serif" style={{fontSize:28}}>Exclusivo Barbershop</h2>
          </div>
          <button className="btn-outline" onClick={()=>setAuth(false)} style={{padding:"9px 18px",fontSize:11}}>Sair</button>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:2,marginBottom:24}}>
          {[["Total",stats.total,"calendar"],["Confirmadas",stats.confirmed,"checkmark"],["Canceladas",stats.cancelled,"xmark"],["Receita",`${stats.revenue}€`,"star"],["Avaliações",stats.reviews,"note"]].map(([l,v,icon])=>(
            <div key={l} style={{background:"#111",border:"1px solid #181818",padding:"18px"}}>
              <div style={{width:30,height:30,borderRadius:8,background:"rgba(201,168,76,.07)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10}}>
                <SFIcon name={icon} size={14} color="#c9a84c"/>
              </div>
              <div className="serif" style={{fontSize:22,color:"#c9a84c",fontWeight:700}}>{v}</div>
              <div style={{color:"#444",fontSize:10,letterSpacing:1,marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{display:"flex",gap:0,marginBottom:24,borderBottom:"1px solid #181818",overflowX:"auto"}}>
          {[["schedule","Agenda","table"],["bookings","Marcações","calendar"],["blocked","Bloqueios","ban"],["reviews",`Avaliações`,"star"]].map(([id,label,icon])=>(
            <button key={id} onClick={()=>setTab(id)}
              style={{padding:"11px 18px",background:"none",border:"none",cursor:"pointer",fontSize:12,fontWeight:700,letterSpacing:.5,display:"flex",gap:6,alignItems:"center",transition:"all .2s",whiteSpace:"nowrap",
                color:tab===id?"#c9a84c":"#444",borderBottom:tab===id?"2px solid #c9a84c":"2px solid transparent",marginBottom:"-1px"}}>
              <SFIcon name={icon} size={13} color={tab===id?"#c9a84c":"#444"}/>{label}
            </button>
          ))}
        </div>

        {/* ── AGENDA ── */}
        {tab==="schedule"&&(
          <div>
            <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:22,flexWrap:"wrap"}}>
              <div>
                <label style={{fontSize:10,color:"#444",letterSpacing:2,display:"block",marginBottom:5}}>DIA</label>
                <input type="date" value={schedDate} onChange={e=>setSchedDate(e.target.value)} style={{maxWidth:200}}/>
              </div>
              <div style={{marginTop:20,color:"#888",fontSize:13}}>{fmtDate(schedDate)}</div>
              {schedBlocked&&<span style={{marginTop:20,background:"rgba(252,129,74,.1)",border:"1px solid rgba(252,129,74,.25)",color:"#fc814a",padding:"4px 12px",borderRadius:6,fontSize:11}}>Fechado</span>}
            </div>
            {/* Desktop table */}
            <div className="sched-table" style={{background:"#111",border:"1px solid #181818",borderRadius:10,overflow:"hidden"}}>
              <div style={{display:"grid",gridTemplateColumns:"80px 1fr 1fr 160px 90px",background:"#0d0d0d",borderBottom:"1px solid #1e1e1e"}}>
                {["HORA","CLIENTE","SERVIÇOS","CONTACTO","ESTADO"].map(h=><div key={h} style={{padding:"10px 14px",fontSize:9,letterSpacing:2,color:"#444",fontWeight:700}}>{h}</div>)}
              </div>
              {schedBlocked?(
                <div style={{padding:"40px 0",textAlign:"center",color:"#333"}}><SFIcon name="ban" size={28} color="#252525"/><div style={{marginTop:10,fontSize:13}}>Este dia não tem marcações disponíveis</div></div>
              ):(
                schedRows.map(({hour,booking:bk})=>(
                  <div key={hour} className="sched-row"
                    style={{display:"grid",gridTemplateColumns:"80px 1fr 1fr 160px 90px",borderBottom:"1px solid #161616",minHeight:56,alignItems:"center",background:bk?"rgba(201,168,76,.02)":"transparent"}}>
                    <div style={{padding:"10px 14px"}}>
                      <div className="serif" style={{fontSize:15,color:bk?"#c9a84c":"#2a2a2a",fontWeight:700}}>{hour}</div>
                    </div>
                    <div style={{padding:"10px 14px"}}>
                      {bk?(<div>
                        <div style={{fontWeight:700,fontSize:13,color:"#f0e8d8",marginBottom:2}}>{bk.name}</div>
                        {bk.notes&&<div style={{fontSize:11,color:"#555",fontStyle:"italic",lineHeight:1.4}}>{bk.notes}</div>}
                      </div>):(<span style={{color:"#252525",fontSize:12}}>— Disponível —</span>)}
                    </div>
                    <div style={{padding:"10px 14px"}}>
                      {bk&&<div style={{display:"flex",flexWrap:"wrap",gap:4}}>{(bk.serviceNames||[bk.serviceName]).map((n,i)=><span key={i} style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"2px 7px",fontSize:10}}>{n}</span>)}</div>}
                    </div>
                    <div style={{padding:"10px 14px"}}>
                      {bk&&<div style={{fontSize:11,color:"#555",lineHeight:1.9}}>
                        <div style={{display:"flex",gap:4,alignItems:"center"}}><SFIcon name="phone" size={10} color="#555"/>{bk.phone}</div>
                        {bk.email&&<div style={{display:"flex",gap:4,alignItems:"center"}}><SFIcon name="mail" size={10} color="#555"/>{bk.email}</div>}
                        {bk.reviewSent&&<div style={{color:"#68d391",fontSize:10,display:"flex",gap:4,alignItems:"center"}}><SFIcon name="star" size={10} color="#68d391"/>avaliação enviada</div>}
                      </div>}
                    </div>
                    <div style={{padding:"10px 14px"}}>
                      {bk&&<div style={{display:"flex",flexDirection:"column",gap:4}}>
                        <span className="tag-confirmed" style={{padding:"2px 8px",borderRadius:4,fontSize:9,fontWeight:700,letterSpacing:.5}}>CONFIRM.</span>
                        <span className="serif" style={{color:"#c9a84c",fontSize:13,fontWeight:700}}>{bk.servicePrice}€</span>
                      </div>}
                    </div>
                  </div>
                ))
              )}
            </div>
            {/* Mobile cards */}
            <div className="sched-cards" style={{display:"none",flexDirection:"column",gap:8}}>
              {schedBlocked?(
                <div style={{textAlign:"center",padding:"32px 0",color:"#333"}}><SFIcon name="ban" size={28} color="#252525"/><div style={{marginTop:10,fontSize:13}}>Dia fechado</div></div>
              ):(
                schedRows.map(({hour,booking:bk})=>(
                  <div key={hour} style={{background:bk?"#111":"rgba(255,255,255,.015)",border:`1px solid ${bk?"#1e1e1e":"#141414"}`,borderRadius:10,padding:"14px 16px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:bk?8:0}}>
                      <div className="serif" style={{fontSize:18,color:bk?"#c9a84c":"#2a2a2a",fontWeight:700}}>{hour}</div>
                      {bk&&<span className="tag-confirmed" style={{padding:"2px 8px",borderRadius:4,fontSize:9,fontWeight:700,letterSpacing:.5}}>CONFIRMADA</span>}
                    </div>
                    {bk&&(<>
                      <div style={{fontWeight:700,fontSize:14,color:"#f0e8d8",marginBottom:6}}>{bk.name}</div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:8}}>{(bk.serviceNames||[bk.serviceName]).map((n,i)=><span key={i} style={{background:"rgba(201,168,76,.08)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"2px 8px",fontSize:11}}>{n}</span>)}</div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        <div style={{fontSize:12,color:"#555"}}>{bk.phone}{bk.email&&<div style={{fontSize:11}}>{bk.email}</div>}</div>
                        <div className="serif" style={{color:"#c9a84c",fontSize:16,fontWeight:700}}>{bk.servicePrice}€</div>
                      </div>
                      {bk.notes&&<div style={{marginTop:8,fontSize:12,color:"#666",fontStyle:"italic",borderLeft:"2px solid rgba(201,168,76,.3)",paddingLeft:8}}>{bk.notes}</div>}
                    </>)}
                  </div>
                ))
              )}
            </div>
            {!schedBlocked&&(
              <div style={{display:"flex",gap:12,marginTop:14,flexWrap:"wrap"}}>
                {[[`${schedRows.filter(r=>r.booking).length}`,"marcações","calendar"],[`${schedRows.filter(r=>!r.booking).length}`,"livres","clock"],[`${schedRows.filter(r=>r.booking).reduce((s,r)=>s+r.booking.servicePrice,0)}€`,"receita","star"]].map(([val,label,icon])=>(
                  <div key={label} style={{background:"#111",border:"1px solid #181818",borderRadius:8,padding:"10px 16px",display:"flex",gap:8,alignItems:"center"}}>
                    <SFIcon name={icon} size={13} color="#c9a84c"/>
                    <span className="serif" style={{color:"#c9a84c",fontWeight:700}}>{val}</span>
                    <span style={{color:"#555",fontSize:11}}>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── MARCAÇÕES ── */}
        {tab==="bookings"&&(
          <div>
            <div style={{display:"flex",gap:10,marginBottom:18,flexWrap:"wrap"}}>
              <input placeholder="Pesquisar nome, email ou telefone..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,minWidth:200}}/>
              <div style={{display:"flex",gap:6}}>
                {[["all","Todas"],["confirmed","Confirmadas"],["cancelled","Canceladas"]].map(([v,l])=>(
                  <button key={v} onClick={()=>setFilter(v)}
                    style={{padding:"10px 14px",fontSize:11,cursor:"pointer",border:"1px solid",borderRadius:6,transition:"all .2s",
                      borderColor:filter===v?"#c9a84c":"#1e1e1e",background:filter===v?"rgba(201,168,76,.07)":"#111",color:filter===v?"#c9a84c":"#444",fontWeight:600}}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
            {allFiltered.length===0?(
              <div style={{textAlign:"center",padding:"48px 0",color:"#2a2a2a"}}><SFIcon name="calendar" size={32} color="#252525"/><div style={{marginTop:12,fontSize:13}}>Sem marcações</div></div>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:2}}>
                {allFiltered.map(b=>(
                  <div key={b.id} style={{background:"#111",border:"1px solid #181818",borderRadius:8,padding:"14px 18px"}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:12,flexWrap:"wrap"}}>
                      <div style={{flex:1,minWidth:150}}>
                        <div style={{fontWeight:700,fontSize:14,marginBottom:2}}>{b.name}</div>
                        <div style={{color:"#444",fontSize:11,display:"flex",gap:4,alignItems:"center",marginBottom:1}}><SFIcon name="phone" size={10} color="#444"/>{b.phone}</div>
                        {b.email&&<div style={{color:"#444",fontSize:11,display:"flex",gap:4,alignItems:"center"}}><SFIcon name="mail" size={10} color="#444"/>{b.email}</div>}
                        {b.reviewSent&&<div style={{color:"#68d391",fontSize:10,marginTop:3,display:"flex",gap:4,alignItems:"center"}}><SFIcon name="star" size={10} color="#68d391"/>email de avaliação enviado</div>}
                      </div>
                      <div style={{flex:2,minWidth:180}}>
                        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:5}}>{(b.serviceNames||[b.serviceName]).map((n,i)=><span key={i} style={{background:"rgba(201,168,76,.07)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",borderRadius:20,padding:"2px 8px",fontSize:11}}>{n}</span>)}</div>
                        <div style={{color:"#444",fontSize:11,display:"flex",gap:4,alignItems:"center"}}><SFIcon name="calendar" size={10} color="#444"/>{fmtShort(b.date)} · {b.time}h</div>
                        {b.notes&&<div style={{marginTop:6,padding:"6px 10px",background:"rgba(255,255,255,.03)",borderLeft:"2px solid rgba(201,168,76,.3)",borderRadius:"0 4px 4px 0",fontSize:11,color:"#888",fontStyle:"italic"}}>{b.notes}</div>}
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
                        <div className="serif" style={{color:"#c9a84c",fontSize:15,fontWeight:700}}>{b.servicePrice}€</div>
                        <span className={`tag-${b.status}`} style={{padding:"2px 8px",borderRadius:4,fontSize:9,fontWeight:700,letterSpacing:.5}}>
                          {b.status==="confirmed"?"CONFIRMADA":"CANCELADA"}
                        </span>
                        <div style={{display:"flex",gap:4}}>
                          {b.status!=="confirmed"&&<button onClick={()=>updateBooking(b.id,{status:"confirmed"},true)} style={{background:"rgba(72,187,120,.1)",border:"1px solid rgba(72,187,120,.22)",color:"#68d391",padding:"5px 8px",borderRadius:5,cursor:"pointer",display:"flex"}}><SFIcon name="checkmark" size={12} color="#68d391"/></button>}
                          {b.status!=="cancelled"&&<button onClick={()=>updateBooking(b.id,{status:"cancelled"})} style={{background:"rgba(252,129,74,.1)",border:"1px solid rgba(252,129,74,.22)",color:"#fc814a",padding:"5px 8px",borderRadius:5,cursor:"pointer",display:"flex"}}><SFIcon name="xmark" size={12} color="#fc814a"/></button>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── BLOQUEIOS ── */}
        {tab==="blocked"&&(
          <div className="blocked-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,alignItems:"start"}}>
            <div style={{background:"#111",border:"1px solid #181818",borderRadius:12,padding:18}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                <button onClick={prevM} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><SFIcon name="chevronLeft" size={18} color="#c9a84c"/></button>
                <div className="serif" style={{fontSize:14,textTransform:"capitalize"}}>{monthName}</div>
                <button onClick={nextM} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}><SFIcon name="chevronRight" size={18} color="#c9a84c"/></button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:3}}>
                {["D","S","T","Q","Q","S","S"].map((d,i)=><div key={i} style={{textAlign:"center",fontSize:9,color:"#333",fontWeight:700,padding:"2px 0"}}>{d}</div>)}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
                {Array(firstDay===0?6:firstDay-1).fill(null).map((_,i)=><div key={`e${i}`}/>)}
                {Array(daysInMonth).fill(null).map((_,i)=>{
                  const d=ds(i+1),fb=isDayFullyBlocked(blockedDays,d),partial=!fb&&hasAnyBlock(blockedDays,d),sun=getDOW(d)===0,past=d<todayStr();
                  return(
                    <div key={d} onClick={()=>!sun&&!past&&setBDate(d)}
                      style={{borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",aspectRatio:"1",fontSize:11,fontWeight:600,cursor:sun||past?"default":"pointer",position:"relative",
                        background:bDate===d?"#c9a84c":fb?"rgba(252,129,74,.2)":partial?"rgba(232,201,106,.08)":"transparent",
                        color:bDate===d?"#0a0a0a":sun||past?"#252525":fb?"#fc814a":partial?"#e8c96a":"#999",
                        border:bDate===d?"none":fb?"1px solid rgba(252,129,74,.4)":partial?"1px solid rgba(232,201,106,.25)":d===todayStr()?"1px solid rgba(201,168,76,.2)":"1px solid transparent",transition:"all .15s"}}>
                      {i+1}
                      {(fb||partial)&&bDate!==d&&<span style={{position:"absolute",bottom:1,left:"50%",transform:"translateX(-50%)",width:3,height:3,borderRadius:"50%",background:fb?"#fc814a":"#e8c96a"}}/>}
                    </div>
                  );
                })}
              </div>
              {bDate&&<div style={{marginTop:10,textAlign:"center",fontSize:12,color:"#c9a84c",fontWeight:600}}>Selecionado: {fmtShort(bDate)}</div>}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <div style={{background:"#111",border:"1px solid #181818",borderRadius:12,padding:18}}>
                <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:14}}><SFIcon name="ban" size={14} color="#fc814a"/><div style={{fontWeight:700,fontSize:13}}>Adicionar Bloqueio</div></div>
                <div style={{marginBottom:10}}>
                  <label style={{fontSize:10,color:"#444",letterSpacing:1,display:"block",marginBottom:5}}>DATA</label>
                  <input type="date" value={bDate} min={todayStr()} onChange={e=>setBDate(e.target.value)}/>
                </div>
                <div style={{marginBottom:12}}>
                  <label style={{fontSize:10,color:"#444",letterSpacing:1,display:"block",marginBottom:7}}>TIPO</label>
                  <div style={{display:"flex",gap:5}}>
                    {[["day","Dia todo"],["hours","Horas"],["range","Intervalo"]].map(([v,l])=>(
                      <button key={v} onClick={()=>setBType(v)} style={{flex:1,padding:"8px 4px",fontSize:11,fontWeight:700,cursor:"pointer",border:"1px solid",borderRadius:6,transition:"all .15s",
                        borderColor:bType===v?"#c9a84c":"#252525",background:bType===v?"rgba(201,168,76,.1)":"transparent",color:bType===v?"#c9a84c":"#444"}}>{l}</button>
                    ))}
                  </div>
                </div>
                {bType==="hours"&&(
                  <div style={{marginBottom:12}}>
                    <label style={{fontSize:10,color:"#444",letterSpacing:1,display:"block",marginBottom:7}}>HORAS</label>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:4}}>
                      {HOURS_WEEKDAY.map(h=>(
                        <div key={h} onClick={()=>toggleSelH(h)}
                          style={{padding:"7px 3px",textAlign:"center",borderRadius:5,cursor:"pointer",fontSize:11,fontWeight:700,transition:"all .15s",
                            border:`1px solid ${bSelH.includes(h)?"#fc814a":"#252525"}`,background:bSelH.includes(h)?"rgba(252,129,74,.12)":"transparent",color:bSelH.includes(h)?"#fc814a":"#555"}}>
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {bType==="range"&&(
                  <div style={{marginBottom:12}}>
                    <label style={{fontSize:10,color:"#444",letterSpacing:1,display:"block",marginBottom:7}}>INTERVALO</label>
                    <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"center"}}>
                      <select value={bFrom} onChange={e=>setBFrom(e.target.value)}>{HOURS_WEEKDAY.map(h=><option key={h} value={h}>{h}</option>)}</select>
                      <span style={{color:"#444",fontSize:12,textAlign:"center"}}>até</span>
                      <select value={bTo} onChange={e=>setBTo(e.target.value)}>{HOURS_WEEKDAY.map(h=><option key={h} value={h}>{h}</option>)}</select>
                    </div>
                  </div>
                )}
                <div style={{marginBottom:12}}>
                  <label style={{fontSize:10,color:"#444",letterSpacing:1,display:"block",marginBottom:5}}>MOTIVO (opcional)</label>
                  <input placeholder="ex: Feriado, Férias..." value={bReason} onChange={e=>setBR(e.target.value)}/>
                </div>
                <button className="btn-gold" disabled={!bDate||(bType==="hours"&&!bSelH.length)||(bType==="range"&&bFrom>bTo)} onClick={addBlockFn} style={{width:"100%",padding:11,fontSize:11}}>Confirmar Bloqueio</button>
              </div>
              <div style={{background:"#111",border:"1px solid #181818",borderRadius:12,padding:18}}>
                <div style={{fontWeight:700,fontSize:13,marginBottom:12}}>Bloqueios Activos ({blockedDays.length})</div>
                {blockedDays.length===0?<div style={{color:"#2a2a2a",fontSize:12,textAlign:"center",padding:"14px 0"}}>Nenhum</div>:(
                  <div style={{display:"flex",flexDirection:"column",gap:5,maxHeight:240,overflowY:"auto"}}>
                    {[...blockedDays].sort((a,b)=>a.date.localeCompare(b.date)).map(b=>{
                      const lbl=b.type==="day"?"Dia todo":b.type==="range"?`${b.from}–${b.to}`:(b.hours||[]).join(", ");
                      const clr=b.type==="day"?"#fc814a":b.type==="range"?"#e8a44c":"#e8c96a";
                      return(
                        <div key={b.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(252,129,74,.04)",border:"1px solid rgba(252,129,74,.1)",borderRadius:7,padding:"8px 12px",gap:8}}>
                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontSize:12,fontWeight:700,color:"#ddd"}}>{fmtShort(b.date)}</div>
                            <div style={{fontSize:11,color:clr}}>{lbl}</div>
                            {b.reason&&<div style={{fontSize:10,color:"#333",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.reason}</div>}
                          </div>
                          <button onClick={()=>removeBlock(b.id)} style={{background:"rgba(252,129,74,.1)",border:"1px solid rgba(252,129,74,.2)",color:"#fc814a",padding:"4px 6px",borderRadius:5,cursor:"pointer",display:"flex",flexShrink:0}}>
                            <SFIcon name="trash" size={12} color="#fc814a"/>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── AVALIAÇÕES ── */}
        {tab==="reviews"&&(
          <div>
            {reviews.length===0?(
              <div style={{textAlign:"center",padding:"48px 0",color:"#2a2a2a"}}><SFIcon name="star" size={32} color="#252525"/><div style={{marginTop:12,fontSize:13}}>Sem avaliações ainda</div></div>
            ):(
              <div>
                <div style={{display:"flex",gap:14,marginBottom:22,flexWrap:"wrap"}}>
                  <div style={{background:"#111",border:"1px solid #181818",borderRadius:10,padding:"18px 22px",textAlign:"center",minWidth:110}}>
                    <div className="serif" style={{fontSize:38,color:"#c9a84c",fontWeight:900,lineHeight:1}}>{avgR}</div>
                    <div style={{display:"flex",gap:2,justifyContent:"center",margin:"6px 0"}}>
                      {[1,2,3,4,5].map(s=><SFIcon key={s} name="star" size={12} color={s<=Math.round(avgR)?"#c9a84c":"#2a2a2a"}/>)}
                    </div>
                    <div style={{color:"#444",fontSize:10}}>{reviews.length} avaliação{reviews.length!==1?"s":""}</div>
                  </div>
                  <div style={{background:"#111",border:"1px solid #181818",borderRadius:10,padding:"14px 18px",flex:1,minWidth:180}}>
                    {[5,4,3,2,1].map(s=>{const n=reviews.filter(r=>r.stars===s).length; return(
                      <div key={s} style={{display:"flex",alignItems:"center",gap:7,marginBottom:4}}>
                        <span style={{color:"#555",fontSize:10,width:10}}>{s}</span>
                        <SFIcon name="star" size={10} color="#c9a84c"/>
                        <div style={{flex:1,height:4,background:"#1e1e1e",borderRadius:2,overflow:"hidden"}}>
                          <div style={{width:`${reviews.length?n/reviews.length*100:0}%`,height:"100%",background:"linear-gradient(90deg,#c9a84c,#e8c96a)",borderRadius:2}}/>
                        </div>
                        <span style={{color:"#444",fontSize:10,width:14,textAlign:"right"}}>{n}</span>
                      </div>
                    );})}
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {[...reviews].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).map(r=>(
                    <div key={r.id} style={{background:"#111",border:"1px solid #181818",borderRadius:8,padding:"14px 18px",display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
                      <div style={{flex:1,minWidth:180}}>
                        <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{r.name}</div>
                        <div style={{display:"flex",gap:2,marginBottom:5}}>{[1,2,3,4,5].map(s=><SFIcon key={s} name="star" size={12} color={s<=r.stars?"#c9a84c":"#252525"}/>)}</div>
                        {r.comment&&<div style={{fontSize:12,color:"#777",fontStyle:"italic",lineHeight:1.5}}>"{r.comment}"</div>}
                      </div>
                      <div style={{fontSize:11,color:"#444",flexShrink:0}}>{fmtShort(r.date)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CHAT ─────────────────────────────────────────────────────────────────────
function ChatPage() {
  const [messages,setMessages] = useState([{role:"assistant",content:"Olá! 👋 Sou o assistente do Exclusivo Barbershop. Como posso ajudar?"}]);
  const [input,setInput]   = useState("");
  const [loading,setLoading] = useState(false);
  const endRef = useRef(null);
  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:"smooth"}); },[messages,loading]);

  const send = async (text) => {
    const msg=text||input.trim(); if(!msg||loading) return;
    setInput("");
    const next=[...messages,{role:"user",content:msg}];
    setMessages(next); setLoading(true);
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:300,system:SYSTEM_PROMPT,messages:next.map(m=>({role:m.role,content:m.content}))})});
      const data=await res.json();
      setMessages([...next,{role:"assistant",content:data.content?.[0]?.text||"Desculpe, tente novamente."}]);
    } catch { setMessages([...next,{role:"assistant",content:"Erro de ligação. Tente novamente."}]); }
    setLoading(false);
  };

  return (
    <div className="page-content" style={{paddingTop:64,height:"100vh",background:"#0a0a0a",display:"flex",flexDirection:"column"}}>
      <div style={{maxWidth:620,width:"100%",margin:"0 auto",flex:1,display:"flex",flexDirection:"column",padding:"0 16px"}}>
        <div style={{padding:"20px 0 12px",borderBottom:"1px solid #141414"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:44,height:44,borderRadius:14,background:"linear-gradient(135deg,#7a5c10,#c9a84c)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <SFIcon name="scissors" size={22} color="#0a0a0a"/>
            </div>
            <div>
              <div className="serif" style={{fontSize:17,fontWeight:700}}>Exclusivo Barbershop</div>
              <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#444"}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:"#48bb78"}}/>Assistente disponível
              </div>
            </div>
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"16px 0",display:"flex",flexDirection:"column",gap:10}}>
          {messages.map((m,i)=>(
            <div key={i} className="chat-msg" style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
              <div style={{maxWidth:"78%",padding:"12px 16px",borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",
                background:m.role==="user"?"linear-gradient(135deg,#7a5c10,#c9a84c)":"#141414",
                border:m.role==="assistant"?"1px solid #1a1a1a":"none",fontSize:14,lineHeight:1.7,color:"#f0e8d8"}}>
                {m.content}
              </div>
            </div>
          ))}
          {loading&&(
            <div style={{display:"flex",gap:5,padding:"12px 16px",background:"#141414",border:"1px solid #1a1a1a",borderRadius:"16px 16px 16px 4px",width:"fit-content"}}>
              {[0,1,2].map(i=><div key={i} className="dot" style={{animationDelay:`${i*.2}s`}}/>)}
            </div>
          )}
          <div ref={endRef}/>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",padding:"8px 0"}}>
          {["Quais os serviços?","Qual o horário?","Como marcar?","Onde ficam?"].map((s,i)=>(
            <button key={i} onClick={()=>send(s)} style={{background:"rgba(201,168,76,.06)",border:"1px solid rgba(201,168,76,.15)",color:"#c9a84c",padding:"5px 12px",borderRadius:20,cursor:"pointer",fontSize:12}}>{s}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8,padding:"8px 0 16px",borderTop:"1px solid #141414"}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Escreve uma mensagem..." style={{flex:1}}/>
          <button className="btn-gold" onClick={()=>send()} disabled={loading||!input.trim()} style={{padding:"12px 16px",display:"flex",alignItems:"center",justifyContent:"center",opacity:input.trim()?1:.3}}>
            <SFIcon name="send" size={16} color="#0a0a0a"/>
          </button>
        </div>
      </div>
    </div>
  );
}
