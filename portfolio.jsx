import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "portfolio-projects";
const ADMIN_PASSWORD = "Shayyad2024!";

const translations = {
  fr: {
    nav: { home: "Accueil", skills: "Compétences", projects: "Projets", contact: "Contact" },
    hero: { subtitle: "✦ Portfolio de Mujin", title1: "Créateur", title2: "de présences", title3: "digitales", desc: "Je suis Mujin, développeur et designer freelance. Je transforme vos idées en expériences digitales mémorables — sites Shopify, WordPress et identités visuelles.", btn1: "Voir mes projets", btn2: "Me contacter" },
    skills: { title: "Mes compétences", badge: "✦ Expertise" },
    projects: { title: "Mes projets", badge: "✦ Réalisations", add: "+ Ajouter", admin: "Espace Admin", visit: "VISITER →" },
    contact: { title: "Travaillons ensemble", badge: "✦ Contact", email: "Email", tel: "Téléphone" },
    admin: { loginTitle: "Accès Admin", passPlaceholder: "Mot de passe", cancel: "Annuler", validate: "Valider", newProj: "Nouveau Projet", save: "Enregistrer" }
  },
  en: {
    nav: { home: "Home", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: { subtitle: "✦ Mujin's Portfolio", title1: "Creator", title2: "of digital", title3: "presences", desc: "I'm Mujin, freelance developer and designer. I transform your ideas into memorable digital experiences — Shopify, WordPress sites, and visual identities.", btn1: "View my work", btn2: "Contact me" },
    skills: { title: "My Skills", badge: "✦ Expertise" },
    projects: { title: "My Projects", badge: "✦ Works", add: "+ Add Project", admin: "Admin Space", visit: "VISIT →" },
    contact: { title: "Let's work together", badge: "✦ Contact", email: "Email", tel: "Phone" },
    admin: { loginTitle: "Admin Access", passPlaceholder: "Password", cancel: "Cancel", validate: "Validate", newProj: "New Project", save: "Save" }
  }
};

const categoryColors = { Shopify: "#c0392b", WordPress: "#922b21", Branding: "#7b241c", "Flyer / Print": "#641e16", Autre: "#4a0e0e" };

export default function Portfolio() {
  const [lang, setLang] = useState("fr");
  const t = translations[lang];
  
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  
  const [form, setForm] = useState({
    title: "", category: "Shopify", descFr: "", descEn: "", tags: "", year: "2026", url: "", image: null
  });

  useEffect(() => {
    const load = async () => {
      const res = await window.storage.get(STORAGE_KEY);
      if (res?.value) setProjects(JSON.parse(res.value));
    };
    load();
  }, []);

  const saveProjects = async (p) => {
    await window.storage.set(STORAGE_KEY, JSON.stringify(p));
  };

  const handleAdd = () => {
    const newProject = { ...form, id: Date.now(), color: categoryColors[form.category] };
    const updated = [...projects, newProject];
    setProjects(updated);
    saveProjects(updated);
    setShowForm(false);
    setForm({ title: "", category: "Shopify", descFr: "", descEn: "", tags: "", year: "2026", url: "", image: null });
    setImagePreview(null);
  };

  const handleDelete = (id) => {
    if(confirm("Supprimer ce projet ?")) {
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
      saveProjects(updated);
    }
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#0a0a0a", color: "#f5f0eb", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Libre+Baskerville&display=swap');
        .nav-link { cursor: pointer; font-family: 'Libre Baskerville'; font-size: 12px; color: #888; text-transform: uppercase; transition: 0.3s; }
        .nav-link:hover { color: #e74c3c; }
        .btn-primary { background: #c0392b; color: white; border: none; padding: 12px 24px; cursor: pointer; font-family: 'Libre Baskerville'; font-size: 11px; text-transform: uppercase; }
        .btn-outline { background: transparent; color: #c0392b; border: 1px solid #c0392b; padding: 10px 20px; cursor: pointer; font-size: 11px; text-transform: uppercase; }
        .flag-btn { cursor: pointer; font-size: 20px; background: none; border: none; opacity: 0.5; transition: 0.3s; }
        .flag-btn.active { opacity: 1; transform: scale(1.2); }
        input, textarea, select { background: #111; border: 1px solid #222; color: white; width: 100%; padding: 10px; margin-bottom: 10px; border-radius: 4px; }
        .project-card { background: #111; border-top: 3px solid; transition: 0.3s; overflow: hidden; }
        .project-card:hover { transform: translateY(-5px); }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 100, background: "rgba(10,10,10,0.9)", padding: "20px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ fontWeight: 900, letterSpacing: 3, fontFamily: 'Playfair Display', fontSize: 20 }}>MUJIN</div>
        <div style={{ display: "flex", gap: 25, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 20 }}>
            {Object.keys(t.nav).map(key => <span key={key} className="nav-link" onClick={() => document.getElementById(key).scrollIntoView({behavior:'smooth'})}>{t.nav[key]}</span>)}
          </div>
          <div style={{ marginLeft: 20, display: "flex", gap: 10, borderLeft: "1px solid #333", paddingLeft: 20 }}>
            <button className={`flag-btn ${lang === 'fr' ? 'active' : ''}`} onClick={() => setLang('fr')}>🇫🇷</button>
            <button className={`flag-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>🇬🇧</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ height: "100vh", display: "flex", alignItems: "center", padding: "0 10%" }}>
        <div style={{ maxWidth: 800 }}>
          <p style={{ color: "#c0392b", fontSize: 12, letterSpacing: 4, marginBottom: 20, textTransform: "uppercase" }}>{t.hero.subtitle}</p>
          <h1 style={{ fontSize: "clamp(50px, 8vw, 90px)", fontFamily: 'Playfair Display', lineHeight: 1.1 }}>
            <span style={{ color: "#e74c3c", fontStyle: "italic" }}>{t.hero.title1}</span><br />{t.hero.title2}<br />{t.hero.title3}
          </h1>
          <p style={{ color: "#888", margin: "30px 0", lineHeight: 1.8, maxWidth: 550, fontSize: 18 }}>{t.hero.desc}</p>
          <div style={{ display: "flex", gap: 15 }}>
            <button className="btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({behavior:'smooth'})}>{t.hero.btn1}</button>
            <button className="btn-outline" onClick={() => document.getElementById('contact').scrollIntoView({behavior:'smooth'})}>{t.hero.btn2}</button>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "100px 10%", background: "#080808" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60 }}>
          <div>
            <p style={{ color: "#c0392b", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>{t.projects.badge}</p>
            <h2 style={{ fontSize: 45, fontFamily: 'Playfair Display' }}>{t.projects.title}</h2>
          </div>
          <button className="btn-primary" onClick={() => isAdmin ? setShowForm(true) : setShowLoginModal(true)}>
            {isAdmin ? t.projects.add : t.projects.admin}
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 40 }}>
          {projects.map(p => (
            <div key={p.id} className="project-card" style={{ borderTopColor: p.color }}>
              {isAdmin && <button onClick={() => handleDelete(p.id)} style={{ position: "absolute", right: 15, top: 15, background: "rgba(0,0,0,0.5)", border: "none", color: "#fff", cursor: "pointer", width: 30, height: 30, borderRadius: "50%" }}>×</button>}
              {p.image && <img src={p.image} style={{ width: "100%", height: 220, objectFit: "cover" }} />}
              <div style={{ padding: 30 }}>
                <span style={{ fontSize: 10, color: p.color, fontWeight: "bold", letterSpacing: 1 }}>{p.category} — {p.year}</span>
                <h3 style={{ margin: "15px 0", fontFamily: 'Playfair Display', fontSize: 22 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "#777", lineHeight: 1.6, minHeight: 70 }}>{lang === 'fr' ? p.descFr : p.descEn}</p>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer" style={{ color: "#c0392b", textDecoration: "none", fontSize: 12, fontWeight: "bold", display: "inline-block", marginTop: 20, borderBottom: "1px solid" }}>{t.projects.visit}</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 10%", textAlign: "center", borderTop: "1px solid #1a1a1a" }}>
        <p style={{ color: "#c0392b", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>{t.contact.badge}</p>
        <h2 style={{ fontSize: 45, fontFamily: 'Playfair Display', margin: "20px 0" }}>{t.contact.title}</h2>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 40 }}>
          <a href="mailto:Shayyad77@gmail.com" style={{ textDecoration: "none" }}><button className="btn-primary">📧 {t.contact.email}</button></a>
          <a href="tel:0668539813" style={{ textDecoration: "none" }}><button className="btn-outline">📞 {t.contact.tel}</button></a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "40px", textAlign: "center", color: "#444", fontSize: 12, letterSpacing: 1 }}>
        © 2026 MUJIN DESIGN - TOUS DROITS RÉSERVÉS
      </footer>

      {/* MODALS (Login & Form) restent identiques à la version précédente */}
      {/* ... code des modals ... */}
      {showLoginModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.95)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#0f0f0f", padding: 40, width: 400, borderTop: "3px solid #c0392b" }}>
            <h3 style={{ marginBottom: 20 }}>{t.admin.loginTitle}</h3>
            <input type="password" placeholder={t.admin.passPlaceholder} value={passwordInput} onChange={e => setPasswordInput(e.target.value)} />
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn-outline" onClick={() => setShowLoginModal(false)}>{t.admin.cancel}</button>
              <button className="btn-primary" onClick={() => { if(passwordInput === ADMIN_PASSWORD) { setIsAdmin(true); setShowLoginModal(false); setShowForm(true); } else { alert("Accès refusé"); } }}>{t.admin.validate}</button>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.95)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", overflowY: "auto" }}>
          <div style={{ background: "#0f0f0f", padding: 40, width: 500, margin: "50px 0" }}>
            <h3 style={{ marginBottom: 20 }}>{t.admin.newProj}</h3>
            <input placeholder="Titre du projet" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            <input type="file" onChange={e => {
              const reader = new FileReader();
              reader.onload = () => { setForm({...form, image: reader.result}); setImagePreview(reader.result); };
              reader.readAsDataURL(e.target.files[0]);
            }} />
            {imagePreview && <img src={imagePreview} style={{ width: "100%", height: 120, objectFit: "cover", marginBottom: 15 }} />}
            <input placeholder="URL (https://...)" value={form.url} onChange={e => setForm({...form, url: e.target.value})} />
            <textarea placeholder="Description FR" value={form.descFr} onChange={e => setForm({...form, descFr: e.target.value})} />
            <textarea placeholder="Description EN" value={form.descEn} onChange={e => setForm({...form, descEn: e.target.value})} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                {Object.keys(categoryColors).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input value={form.year} onChange={e => setForm({...form, year: e.target.value})} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
              <button className="btn-outline" onClick={() => setShowForm(false)}>{t.admin.cancel}</button>
              <button className="btn-primary" onClick={handleAdd}>{t.admin.save}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}