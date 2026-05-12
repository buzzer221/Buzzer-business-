import { useState, useEffect, useRef } from "react";

const WA = "https://wa.me/221772097384?text=Bonjour%20Boubacar%2C%20je%20suis%20intéressé%20par%20votre%20formation";
const IG = "https://instagram.com/Buzzerrb";
const SUPABASE_URL = "https://VOTRE_URL.supabase.co";
const SUPABASE_KEY = "VOTRE_ANON_KEY";
const DEMO = SUPABASE_URL.includes("VOTRE_URL");

/* ── Auth ─────────────────────────────────────────────────── */
const auth = {
  async sendOtp(email) {
    if (DEMO) return { ok: true };
    try {
      const r = await fetch(`${SUPABASE_URL}/auth/v1/otp`, { method:"POST", headers:{"Content-Type":"application/json",apikey:SUPABASE_KEY}, body:JSON.stringify({email,create_user:true}) });
      return r.ok ? {ok:true} : {ok:false,error:"Erreur d'envoi"};
    } catch { return {ok:false,error:"Erreur réseau"}; }
  },
  async verifyOtp(email, token) {
    if (DEMO) { const s={email,pack:null}; localStorage.setItem("bb_s",JSON.stringify(s)); return {ok:true,session:s}; }
    try {
      const r = await fetch(`${SUPABASE_URL}/auth/v1/verify`, { method:"POST", headers:{"Content-Type":"application/json",apikey:SUPABASE_KEY}, body:JSON.stringify({email,token,type:"email"}) });
      const d = await r.json();
      if (r.ok && d.access_token) { const s={email,pack:null}; localStorage.setItem("bb_s",JSON.stringify(s)); return {ok:true,session:s}; }
      return {ok:false,error:d.msg||"Code invalide"};
    } catch { return {ok:false,error:"Erreur réseau"}; }
  },
  getSession() { try { return JSON.parse(localStorage.getItem("bb_s")); } catch { return null; } },
  update(u) { const s=this.getSession()||{}; localStorage.setItem("bb_s",JSON.stringify({...s,...u})); },
  signOut() { localStorage.removeItem("bb_s"); },
  getPaid() { try { return JSON.parse(localStorage.getItem("bb_paid")||"[]"); } catch { return []; } },
  addPaid(k) { const p=this.getPaid(); if(!p.includes(k)) p.push(k); localStorage.setItem("bb_paid",JSON.stringify(p)); },
  getDone() { try { return JSON.parse(localStorage.getItem("bb_done")||"[]"); } catch { return []; } },
  setDone(l) { localStorage.setItem("bb_done",JSON.stringify(l)); },
};

/* ── Courses ──────────────────────────────────────────────── */
const COURSES = {
  decouverte: {
    label:"Pack Découverte", price:"5 000 FCFA",
    modules:[
      { title:"Module 1 — Introduction au Business Digital", lessons:[
        { title:"Qu'est-ce que le business digital ?", content:`## Qu'est-ce que le business digital ?\n\nLe business digital désigne toute activité économique utilisant Internet comme canal principal pour vendre, promouvoir ou livrer un service.\n\n### Pourquoi maintenant ?\n\nEn Afrique de l'Ouest, plus de **60 % de la population** a accès à Internet via smartphone. Des millions de clients potentiels sont accessibles depuis votre téléphone.\n\n### Les 4 types les plus rentables\n\n1. **Freelance digital** — Vendre vos compétences en ligne\n2. **Vente de formations** — Partager votre savoir-faire\n3. **Affiliation** — Promouvoir des produits et toucher une commission\n4. **E-commerce** — Vendre des produits numériques ou physiques\n\n### Les avantages clés\n\n- Démarrer avec zéro capital\n- Travailler depuis n'importe où\n- Revenus illimités\n- Pas de diplôme requis\n\n> 💡 **Conseil de Boubacar :** Commencez imparfaitement et améliorez en chemin. C'est le secret des 10 % qui réussissent.` },
        { title:"Créer son profil professionnel en ligne", content:`## Créer son profil professionnel en ligne\n\n### Les 3 plateformes essentielles\n\n**1. WhatsApp Business**\n- Téléchargez WhatsApp Business (gratuit)\n- Photo de profil professionnelle\n- Description claire de vos services\n- Message de bienvenue automatique\n\n**2. Instagram Business**\n- Passez en compte professionnel\n- Bio : qui vous êtes + ce que vous faites + appel à l'action\n\n**3. TikTok**\n- 3 à 5 vidéos montrant votre expertise\n- Minimum 3 publications par semaine\n\n### La formule d'une bio qui convertit\n\n> [Ce que tu fais] + [Pour qui] + [Résultat] + [Action]\n\n**Exemple :** "🚀 Je crée des sites web pour PME africaines | +50 % de clients | Envoie 'SITE' en message"` },
      ]},
      { title:"Module 2 — Intelligence Artificielle", lessons:[
        { title:"L'IA pour les non-techniciens", content:`## L'IA pour les non-techniciens\n\nL'IA n'est pas de la magie. C'est un outil. Et comme votre téléphone, une fois maîtrisé, il transforme votre productivité.\n\n### Outils IA gratuits à maîtriser\n\n**ChatGPT** — Rédaction, stratégie, réponses clients\n**Canva AI** — Visuels professionnels automatiques\n**Gamma.app** — Présentations et sites en 30 secondes\n\n### Écrire de bons prompts\n\n❌ **Mauvais :** "Écris un post Instagram"\n\n✅ **Bon :** "Écris un post Instagram en français pour promouvoir mes services de création de site web. Cible : entrepreneurs sénégalais. Ton : motivant. 5 hashtags. Maximum 150 mots."\n\n> 💡 La qualité du résultat dépend à 80 % de la qualité de votre instruction.` },
        { title:"Automatiser son business avec l'IA", content:`## Automatiser son business avec l'IA\n\nL'automatisation = faire travailler les outils à votre place.\n\n### Les 5 automatisations essentielles\n\n**1. WhatsApp Business**\n- Message de bienvenue automatique\n- Message d'absence\n- Réponses rapides aux questions fréquentes\n\n**2. Publication automatique**\nBuffer, Meta Business Suite → planifiez 1 semaine en 2 heures\n\n**3. Contenu IA**\n1. ChatGPT génère 30 idées/mois\n2. Vous choisissez les 12 meilleures\n3. Il les rédige\n4. Buffer les publie\n\n**4. Visuels en série**\nUn modèle Canva → dupliquez → changez le texte\n\n**5. Suivi client Google Sheets**\nStatut par prospect : Nouveau / En cours / Client / Perdu\n\n> 💡 Résultat : gérer un business professionnel en **2h/jour** au lieu de 8h.` },
      ]},
      { title:"Module 3 — Créer un site web mobile", lessons:[
        { title:"Créer un site professionnel sans coder", content:`## Créer un site professionnel sans coder\n\n### L'outil recommandé : Carrd.co\n\n- Gratuit pour commencer\n- 100 % mobile\n- Dizaines de modèles professionnels\n\n### Étapes\n\n**1.** Allez sur carrd.co\n**2.** Choisissez "Landing Page" ou "Portfolio"\n**3.** Personnalisez texte + couleurs\n**4.** Ajoutez lien WhatsApp + Instagram\n**5.** Publiez en 1 clic\n\n### Structure d'un bon site\n\n1. **Hero** — Titre accrocheur + ce que vous faites\n2. **Services** — Offres + prix clairs\n3. **Preuves** — Témoignages\n4. **Contact** — Bouton WhatsApp visible\n\n### Exercice\n\nCréez votre site aujourd'hui. Envoyez le lien à Boubacar pour un retour personnalisé.` },
      ]},
    ],
  },
  business: { label:"Pack Business", price:"10 000 FCFA", modules:[] },
  vip:      { label:"Pack VIP Premium", price:"25 000 FCFA", modules:[] },
};

COURSES.business.modules = [
  ...COURSES.decouverte.modules,
  { title:"Module 4 — Tunnel de vente", lessons:[
    { title:"Qu'est-ce qu'un tunnel de vente ?", content:`## Tunnel de vente : De l'inconnu au client\n\n### Les 4 étapes\n\n**1. Découverte** → La personne entend parler de vous\n**2. Intérêt** → Elle visite votre profil\n**3. Décision** → Elle évalue votre offre\n**4. Achat** → Elle passe à l'action\n\n### Le tunnel WhatsApp\n\n**Message de bienvenue automatique :**\n\n"Bonjour 👋 ! Je suis [Votre nom], spécialiste en [service].\n\n1️⃣ Vous cherchez quoi exactement ?\n2️⃣ Quel est votre budget ?\n3️⃣ Pour quand ?"\n\n### Les 3 relances clés\n\n- **J+1 :** "Avez-vous eu le temps de regarder ?"\n- **J+3 :** "-10 % si vous réservez avant vendredi"\n- **J+7 :** "Dernière chance — 2 places restantes"\n\n> 💡 Avec un bon tunnel, 1 contact sur 4 devient client.` },
    { title:"Page de vente qui convertit", content:`## La page de vente en 7 blocs\n\n**Bloc 1 — Accroche**\n❌ "Formation Business Digital"\n✅ "Gagnez 200 000 FCFA/mois avec votre téléphone — sans expérience"\n\n**Bloc 2 — Le problème**\nDécrivez le problème mieux que votre client.\n\n**Bloc 3 — La solution**\nVotre offre = la réponse évidente.\n\n**Bloc 4 — Les preuves**\nTémoignages, captures d'écran, chiffres.\n\n**Bloc 5 — Ce que vous obtenez**\nListe claire et détaillée.\n\n**Bloc 6 — La garantie**\n"7 jours. Pas satisfait = remboursé intégralement."\n\n**Bloc 7 — L'appel à l'action**\nUn seul bouton. Une seule action.\n\n### Mots qui vendent\n✅ "Vous", "Résultat", "Prouvé", "Garanti", "Maintenant"` },
  ]},
  { title:"Module 5 — Trouver des clients", lessons:[
    { title:"7 méthodes pour trouver vos premiers clients", content:`## 7 méthodes prouvées\n\n### Méthode 1 — Réseau chaud\n"Bonjour [Prénom], je viens de lancer [service]. Tu connais quelqu'un qui en a besoin ? Je te donne une commission 🙏"\n\n→ 20 contacts → statistiquement 2 à 4 clients.\n\n### Méthode 2 — Groupes WhatsApp\nAidez d'abord gratuitement → présentez votre offre ensuite.\n\n### Méthode 3 — TikTok\n1 vidéo = jusqu'à 100 000 vues gratuites.\n- "Comment j'ai fait X en Y jours"\n- "3 erreurs à éviter quand…"\n\n### Méthode 4 — Instagram Reels\nRéutilisez vos vidéos TikTok.\n\n### Méthode 5 — DMs ciblés\n"Bonjour [Prénom], je pense pouvoir vous aider à [résultat]. 5 minutes ?"\n→ 20 DMs/jour → 2-3 réponses → 1 client.\n\n### Méthode 6 — Commerçants locaux\n"Je crée votre page Facebook + site + WhatsApp Business pour 25 000 FCFA"\n\n### Méthode 7 — Bouche à oreille\n"10 % de réduction pour chaque recommandation."\n\n> 💡 Objectif : 3 clients dans les 30 premiers jours.` },
    { title:"Stratégie TikTok & WhatsApp avancée", content:`## TikTok & WhatsApp : vos 2 armes principales\n\n### TikTok\n\nSeul réseau où 0 abonné peut faire 1 million de vues.\n\n**Formule :** Hook (0-3s) + Valeur (3-45s) + CTA (5 dernières secondes)\n\n**Hooks qui marchent :**\n- "Ce que les gens qui gagnent bien font avec leur téléphone…"\n- "J'ai gagné 500 000 FCFA ce mois-ci, voici comment :"\n\n| Jour | Contenu |\n|------|---------|\n| Lundi | Motivation + résultats |\n| Mercredi | Tutoriel |\n| Vendredi | Témoignage |\n| Dimanche | Coulisses |\n\n### WhatsApp\n\n**Listes de diffusion :**\n- Liste 1 : Prospects\n- Liste 2 : Clients actifs\n- Liste 3 : Anciens clients\n\n**Séquence de vente :**\nJ+0 → Présentation · J+1 → Témoignage · J+3 → Offre limitée · J+7 → Dernière chance\n\n> 🔑 80 % des ventes se font entre la 4e et la 7e relance.` },
  ]},
];

COURSES.vip.modules = [
  ...COURSES.business.modules,
  { title:"Module 6 — Publicité & Visibilité", lessons:[
    { title:"Facebook & Instagram Ads", content:`## Facebook & Instagram Ads\n\nBudget minimal : **5 000 FCFA/semaine** = 3 000 à 8 000 personnes ciblées.\n\n### Structure gagnante\n\n**Campagne** → Objectif : Messages WhatsApp ou Leads\n\n**Ciblage**\n- Pays : Sénégal, Côte d'Ivoire, Mali\n- Âge : 18-35 ans\n- Intérêts : Entrepreneuriat, Business, Formation\n\n**Vidéo (15-30 secondes)**\n- 0-3s : Le problème\n- 3-20s : La solution\n- 20-30s : Appel à l'action\n\n### Métriques cibles\n\n| Métrique | Objectif |\n|----------|----------|\n| Coût/clic | < 200 FCFA |\n| Taux de clic | > 2 % |\n| Coût/lead | < 1 000 FCFA |\n\n**Règle 3-3-3 :** Testez 3 visuels + 3 textes + 3 audiences. Coupez après 3 jours.` },
  ]},
  { title:"Module 7 — Plan 90 jours & Mindset", lessons:[
    { title:"Plan de revenus sur 90 jours", content:`## Plan de revenus sur 90 jours\n\n### Phase 1 — Fondations (J1-30)\n\n**Semaine 1 :** WhatsApp Business + profils sociaux + logo Canva + site Carrd.co\n**Semaine 2 :** 20 contacts réseau chaud + 5 groupes WhatsApp + première vidéo TikTok\n**Semaine 3 :** Premier client → livraison parfaite → témoignage avec photo\n**Semaine 4 :** Analyse + doubler ce qui marche + automatisations\n\n### Phase 2 — Croissance (J31-60)\n\n**Objectif :** 3-5 clients, 50 000 FCFA/mois\n- Première publicité Facebook (5 000 FCFA)\n- Tunnel de vente WhatsApp\n\n### Phase 3 — Accélération (J61-90)\n\n**Objectif :** 100 000+ FCFA/mois\n- Augmenter le budget pub si ROI positif\n- Offre premium\n- Revenus passifs (formation, ebook)\n\n> 🤝 Boubacar vous accompagne sur WhatsApp à chaque étape.` },
    { title:"Mindset de l'entrepreneur", content:`## Le mindset qui fait la différence\n\n90 % des échecs viennent du mindset, pas du manque de compétences.\n\n### Les 5 croyances à briser\n\n**1. "Je ne suis pas assez qualifié"**\nVous n'avez besoin que d'un niveau au-dessus de votre client.\n\n**2. "Trop de concurrence"**\nLa concurrence prouve qu'il y a de l'argent.\n\n**3. "Pas les moyens"**\nUn téléphone + Internet = tout ce qu'il faut.\n\n**4. "Je vais attendre"**\nIl n'y a jamais de moment parfait.\n\n**5. "Et si ça ne marche pas ?"**\nLa garantie 7 jours vous protège.\n\n### Routine de l'entrepreneur performant\n\n**Matin :** 30 min formation + 30 min sport + 3 priorités du jour\n**Journée :** Blocs de 2h + 1h prospection chaque jour\n**Soir :** Revue du jour + planification lendemain\n\n### Règle des 1 %\n\n+1 % par jour = ×37 en 1 an.\n\n---\n\n> 🏆 Félicitations ! Passez à l'action dès aujourd'hui. Votre futur vous remerciera.` },
  ]},
];

/* ── CSS ──────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --g:#C9973B;--g2:#F2C060;--gp:rgba(201,151,59,.10);--gb:rgba(201,151,59,.20);
  --bg:#07060A;--s1:#0E0C13;--s2:#141219;
  --tx:#F0EBE3;--mt:#7A7485;--grn:#22C55E;
}
body{background:var(--bg);color:var(--tx);font-family:'DM Sans',sans-serif;line-height:1.65;scroll-behavior:smooth}
h1,h2,h3,h4{font-family:'Syne',sans-serif;line-height:1.15}
a{color:inherit;text-decoration:none}
section{padding:88px 0}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font-family:'Syne',sans-serif;font-weight:700;font-size:14px;padding:12px 24px;border-radius:10px;border:none;cursor:pointer;transition:.2s;white-space:nowrap}
.btn-g{background:linear-gradient(135deg,var(--g),var(--g2));color:#07060A;box-shadow:0 4px 20px rgba(201,151,59,.30)}
.btn-g:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(201,151,59,.45)}
.btn-o{background:transparent;border:1.5px solid var(--gb);color:var(--g)}
.btn-o:hover{background:var(--gp);border-color:var(--g)}
.btn-ghost{background:var(--s2);border:1px solid var(--gb);color:var(--tx)}
.btn-ghost:hover{border-color:var(--g)}
.btn-sm{padding:8px 16px;font-size:13px}
.btn-full{width:100%}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none !important}

/* Cards */
.card{background:var(--s1);border:1px solid var(--gb);border-radius:16px;padding:28px;transition:.3s}
.card:hover{border-color:rgba(201,151,59,.4);box-shadow:0 0 32px rgba(201,151,59,.06)}

/* Header */
.hdr{position:sticky;top:0;z-index:300;background:rgba(7,6,10,.92);backdrop-filter:blur(20px);border-bottom:1px solid var(--gb);padding:15px 0}
.hdr-in{display:flex;align-items:center;justify-content:space-between;gap:12px}
.logo{font-family:'Syne',sans-serif;font-weight:800;font-size:19px;cursor:pointer;user-select:none;letter-spacing:-.3px}
.logo span{color:var(--g)}

/* Tag / Divider */
.tag{display:inline-flex;align-items:center;gap:6px;background:var(--gp);border:1px solid var(--gb);color:var(--g);font-size:11px;font-weight:700;padding:4px 12px;border-radius:100px;font-family:'Syne',sans-serif;letter-spacing:.5px}
.div{width:44px;height:3px;background:linear-gradient(90deg,var(--g),var(--g2));border-radius:2px;margin-bottom:18px}

/* Layout */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}

/* Float WA */
.fwa{position:fixed;bottom:26px;right:26px;z-index:999;width:54px;height:54px;border-radius:50%;background:var(--grn);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 22px rgba(34,197,94,.4);cursor:pointer;animation:pulse 2.8s ease infinite}
.fwa:hover{animation:none;transform:scale(1.1)}

/* Modal */
.overlay{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);backdrop-filter:blur(14px)}
.modal{background:var(--s1);border:1px solid var(--gb);border-radius:20px;padding:34px;max-width:420px;width:94%;position:relative;animation:fadeUp .35s ease;max-height:92vh;overflow-y:auto}

/* Form */
.inp{width:100%;background:var(--s2);border:1px solid var(--gb);border-radius:10px;padding:12px 16px;color:var(--tx);font-size:15px;outline:none;transition:.2s;font-family:'DM Sans',sans-serif}
.inp:focus{border-color:var(--g)}
.inp::placeholder{color:var(--mt)}
.inp-w{position:relative}
.inp-w .inp{padding-left:42px}
.inp-w svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);opacity:.65}

/* OTP */
.otp-row{display:flex;gap:9px;justify-content:center;margin:18px 0}
.otp-b{width:48px;height:56px;background:var(--s2);border:1.5px solid var(--gb);border-radius:12px;font-size:22px;font-weight:700;text-align:center;color:var(--tx);outline:none;font-family:'Syne',sans-serif;transition:.2s}
.otp-b:focus{border-color:var(--g)}

/* Alerts */
.alert{padding:10px 14px;border-radius:10px;font-size:13px;margin-bottom:12px;display:flex;align-items:center;gap:8px}
.a-err{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#fca5a5}
.a-ok{background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.3);color:#86efac}
.a-info{background:var(--gp);border:1px solid var(--gb);color:var(--g)}

/* Pricing */
.feat{background:linear-gradient(145deg,rgba(201,151,59,.1),rgba(201,151,59,.03));border:1.5px solid var(--g) !important;position:relative}
.feat-badge{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,var(--g),var(--g2));color:#07060A;font-family:'Syne',sans-serif;font-weight:700;font-size:11px;padding:4px 14px;border-radius:100px;white-space:nowrap}

/* Payment */
.pay-m{border:1.5px solid var(--gb);border-radius:12px;padding:16px;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:14px;margin-bottom:10px}
.pay-m:hover,.pay-m.sel{border-color:var(--g);background:var(--gp)}
.pay-n{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));color:#07060A;font-family:'Syne',sans-serif;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.abox{background:var(--s2);border:2px solid var(--g);border-radius:14px;padding:20px;text-align:center;margin:16px 0}
.abox .code{font-family:'Syne',sans-serif;font-size:26px;font-weight:800;color:var(--g);letter-spacing:5px}

/* Member */
.m-wrap{display:flex;min-height:100vh}
.sidebar{width:255px;flex-shrink:0;background:var(--s1);border-right:1px solid var(--gb)}
.sb-i{padding:10px 20px;cursor:pointer;font-size:13.5px;transition:.15s;border-left:3px solid transparent;display:flex;align-items:center;gap:8px}
.sb-i:hover{background:var(--gp)}
.sb-i.on{background:var(--gp);border-left-color:var(--g);color:var(--g);font-weight:600}
.sb-s{padding:14px 20px 4px;font-size:10px;color:var(--mt);font-weight:700;text-transform:uppercase;letter-spacing:.7px}
.sb-l{padding:8px 20px 8px 36px;cursor:pointer;font-size:12.5px;color:var(--mt);transition:.15s;border-left:3px solid transparent}
.sb-l:hover{color:var(--tx);background:var(--gp)}
.sb-l.on{color:var(--g);border-left-color:var(--g)}
.m-main{flex:1;padding:32px;overflow-y:auto}

/* Markdown */
.md h2{font-size:21px;color:var(--g);margin:22px 0 10px;font-family:'Syne',sans-serif}
.md h3{font-size:17px;margin:18px 0 8px;font-family:'Syne',sans-serif}
.md p{color:var(--mt);margin-bottom:12px;line-height:1.8;font-size:15px}
.md ul,.md ol{padding-left:20px;margin-bottom:12px}
.md li{color:var(--mt);font-size:15px;margin-bottom:5px;line-height:1.7}
.md strong{color:var(--tx);font-weight:600}
.md em{color:var(--g);font-style:italic}
.md blockquote{border-left:3px solid var(--g);padding:10px 16px;background:var(--gp);border-radius:0 10px 10px 0;margin:14px 0}
.md blockquote p{color:var(--tx);margin:0}
.md hr{border:none;border-top:1px solid var(--gb);margin:22px 0}
.md table{width:100%;border-collapse:collapse;margin:14px 0;font-size:14px}
.md th{background:var(--gp);color:var(--g);padding:8px 12px;text-align:left;font-family:'Syne',sans-serif;font-size:13px}
.md td{padding:8px 12px;border-bottom:1px solid var(--gb);color:var(--mt)}

/* FAQ */
.faq{border:1px solid var(--gb);border-radius:12px;overflow:hidden;margin-bottom:9px}
.faq-btn{width:100%;display:flex;justify-content:space-between;align-items:center;padding:17px 22px;background:var(--s1);cursor:pointer;border:none;color:var(--tx);font-family:'Syne',sans-serif;font-weight:600;font-size:14px;text-align:left;transition:.2s;gap:12px}
.faq-btn:hover{background:var(--s2)}
.faq-body{padding:0 22px 18px;background:var(--s1);color:var(--mt);font-size:14.5px;line-height:1.75}

/* Stat */
.stat{background:var(--s1);border:1px solid var(--gb);border-radius:16px;padding:32px;text-align:center;transition:.3s}
.stat:hover{border-color:var(--g);transform:translateY(-4px)}
.stat-n{font-family:'Syne',sans-serif;font-size:50px;font-weight:800;background:linear-gradient(135deg,var(--g),var(--g2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}

/* Chk list */
.chk-list{list-style:none;display:flex;flex-direction:column;gap:10px}
.chk-list li{display:flex;gap:10px;align-items:flex-start;font-size:14px}

/* ── HERO — full graphic, no images ── */
.hero{position:relative;overflow:hidden;padding:110px 0;background:var(--bg)}
.hero-mesh{position:absolute;inset:0;z-index:0;pointer-events:none}
.hero-content{position:relative;z-index:1}

/* Glow blobs */
.blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18}
.blob1{width:600px;height:600px;background:radial-gradient(circle,var(--g) 0%,transparent 70%);top:-200px;right:-100px}
.blob2{width:400px;height:400px;background:radial-gradient(circle,#6C3FD4 0%,transparent 70%);bottom:-150px;left:-80px}
.blob3{width:300px;height:300px;background:radial-gradient(circle,var(--g2) 0%,transparent 70%);top:50%;left:40%}

/* Grid lines */
.grid-lines{position:absolute;inset:0;background-image:linear-gradient(rgba(201,151,59,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,151,59,.04) 1px,transparent 1px);background-size:60px 60px}

/* Floating card */
.float-card{background:rgba(14,12,19,.85);border:1px solid var(--gb);border-radius:14px;padding:16px 20px;backdrop-filter:blur(12px);transition:.3s}
.float-card:hover{border-color:var(--g);transform:translateY(-3px)}

/* Badge pill */
.pill{display:inline-flex;align-items:center;gap:6px;background:rgba(201,151,59,.08);border:1px solid var(--gb);color:var(--mt);font-size:12px;padding:5px 12px;border-radius:100px}
.pill .dot{width:6px;height:6px;border-radius:50%;background:var(--grn);animation:blink 1.8s ease infinite}

/* AI icon grid */
.ai-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.ai-item{background:var(--s1);border:1px solid var(--gb);border-radius:12px;padding:18px 14px;text-align:center;transition:.25s;cursor:default}
.ai-item:hover{border-color:var(--g);background:var(--gp)}

/* Section alternating */
.s-dark{background:var(--bg)}
.s-dim{background:var(--s1)}

/* How it works */
.step-line{position:relative}
.step-line::before{content:'';position:absolute;top:28px;left:calc(50% + 28px);right:0;height:1px;background:linear-gradient(90deg,var(--gb),transparent);display:none}

/* Testimonial */
.testi{background:var(--s1);border:1px solid var(--gb);border-radius:14px;padding:24px;transition:.3s}
.testi:hover{border-color:var(--g)}
.avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--g),var(--g2));display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-weight:800;color:#07060A;font-size:16px;flex-shrink:0}

/* CTA */
.cta-sec{background:linear-gradient(135deg,#120f1c,#09080d);border-top:1px solid var(--gb);position:relative;overflow:hidden}
.cta-blob{position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(201,151,59,.12) 0%,transparent 70%);top:-200px;left:50%;transform:translateX(-50%);pointer-events:none}

/* Promo box */
.promo{background:linear-gradient(135deg,rgba(201,151,59,.12),rgba(201,151,59,.04));border:1.5px solid var(--g);border-radius:16px;padding:32px;max-width:680px;margin:0 auto;text-align:center}

/* Animations */
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes shimmer{0%,100%{opacity:.7}50%{opacity:1}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.fu{animation:fadeUp .65s ease both}
.sa{animation:spin 1s linear infinite}
.shimmer{animation:shimmer 2.5s ease infinite}

@media(max-width:768px){
  .g2,.g3,.g4,.ai-grid{grid-template-columns:1fr}
  h1.big{font-size:30px !important}
  section{padding:60px 0}
  .hero{padding:72px 0}
  .hide-sm{display:none}
  .m-wrap{flex-direction:column}
  .sidebar{width:100%;border-right:none;border-bottom:1px solid var(--gb)}
  .m-main{padding:20px}
  .otp-b{width:42px;height:52px;font-size:18px}
  .blob{display:none}
}
`;

/* ── Utils ────────────────────────────────────────────────── */
function renderMD(s){
  return s
    .replace(/^## (.+)$/gm,"<h2>$1</h2>")
    .replace(/^### (.+)$/gm,"<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
    .replace(/\*(.+?)\*/g,"<em>$1</em>")
    .replace(/`([^`]+)`/g,"<code>$1</code>")
    .replace(/^> (.+)$/gm,"<blockquote><p>$1</p></blockquote>")
    .replace(/^---$/gm,"<hr>")
    .replace(/^\| (.+) \|$/gm,m=>"<tr>"+m.split("|").filter(Boolean).map(c=>`<td>${c.trim()}</td>`).join("")+"</tr>")
    .replace(/(<tr>[\s\S]*?<\/tr>\n?)+/g,m=>`<table>${m}</table>`)
    .replace(/^- (.+)$/gm,"<li>$1</li>")
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g,m=>`<ul>${m}</ul>`)
    .replace(/^\d+\. (.+)$/gm,"<li>$1</li>")
    .replace(/^(?!<[htbulpdoirc]).+$/gm,p=>p.trim()?`<p>${p}</p>`:"")
    .replace(/\n{2,}/g,"");
}
function genCode(){const c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return"BB-"+Array.from({length:8},()=>c[Math.floor(Math.random()*c.length)]).join("");}
function Counter({target,suffix}){
  const [n,setN]=useState(0);const r=useRef(null);const d=useRef(false);
  useEffect(()=>{
    const o=new IntersectionObserver(([e])=>{
      if(e.isIntersecting&&!d.current){d.current=true;const inc=target/(1600/16);let cur=0;
        const t=setInterval(()=>{cur=Math.min(cur+inc,target);setN(Math.floor(cur));if(cur>=target)clearInterval(t);},16);}
    },{threshold:.3});
    if(r.current)o.observe(r.current);return()=>o.disconnect();
  },[target]);
  return <span ref={r}>{n.toLocaleString()}{suffix}</span>;
}

/* ── Icons ────────────────────────────────────────────────── */
const Ic={
  Wa:()=><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  Ig:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
  Mail:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  User:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Book:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
  Home:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Out:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Chk:({c})=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c||"var(--g)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,marginTop:2}}><polyline points="20 6 9 17 4 12"/></svg>,
  Chev:({open})=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--g)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{transform:open?"rotate(180deg)":"none",transition:"transform .3s",flexShrink:0}}><polyline points="6 9 12 15 18 9"/></svg>,
  Copy:()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  Spin:()=><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sa"><circle cx="12" cy="12" r="10" strokeOpacity=".25"/><path d="M12 2a10 10 0 0 1 10 10"/></svg>,
  Star:()=><svg width="13" height="13" viewBox="0 0 24 24" fill="var(--g)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Award:()=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--g)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  Zap:()=><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--g)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0,marginTop:2}}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

/* ── OTP Input ────────────────────────────────────────────── */
function OTPInput({value,onChange}){
  const refs=Array.from({length:6},()=>useRef(null));
  const digits=(value+"      ").slice(0,6).split("");
  const handle=(i,e)=>{const v=e.target.value.replace(/\D/g,"").slice(-1);const n=[...digits];n[i]=v;onChange(n.join("").trim());if(v&&i<5)refs[i+1].current?.focus();};
  const kd=(i,e)=>{if(e.key==="Backspace"&&!digits[i].trim()&&i>0)refs[i-1].current?.focus();};
  const paste=e=>{const p=e.clipboardData.getData("text").replace(/\D/g,"").slice(0,6);onChange(p);refs[Math.min(p.length-1,5)].current?.focus();};
  return(<div className="otp-row">{digits.map((d,i)=><input key={i} ref={refs[i]} className="otp-b" maxLength={1} value={d.trim()} onChange={e=>handle(i,e)} onKeyDown={e=>kd(i,e)} onPaste={paste}/>)}</div>);
}

/* ── Auth Modal ───────────────────────────────────────────── */
function AuthModal({close,onAuth}){
  const [step,setStep]=useState("email");
  const [email,setEmail]=useState("");
  const [otp,setOtp]=useState("");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [timer,setTimer]=useState(0);
  const startTimer=()=>{setTimer(60);const t=setInterval(()=>setTimer(v=>{if(v<=1){clearInterval(t);return 0;}return v-1;}),1000);};
  const send=async()=>{
    if(!email.includes("@")||!email.includes(".")){setError("Email invalide");return;}
    setLoading(true);setError("");
    const r=await auth.sendOtp(email);setLoading(false);
    if(r.ok){setStep("otp");startTimer();}else setError(r.error||"Erreur");
  };
  const verify=async()=>{
    if(otp.replace(/\s/g,"").length<6){setError("Entrez les 6 chiffres");return;}
    setLoading(true);setError("");
    const r=await auth.verifyOtp(email,otp.trim());setLoading(false);
    if(r.ok){setStep("done");setTimeout(()=>{onAuth(r.session);close();},900);}
    else setError(r.error||"Code incorrect");
  };
  return(
    <div className="overlay" onClick={close}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button onClick={close} style={{position:"absolute",top:14,right:16,background:"none",border:"none",color:"var(--mt)",cursor:"pointer",fontSize:20}}>✕</button>
        {step==="done"&&<div style={{textAlign:"center",padding:"24px 0"}}><div style={{fontSize:50,marginBottom:14}}>🎉</div><h3 style={{fontFamily:"Syne",fontSize:22,marginBottom:8}}>Connexion réussie !</h3><p style={{color:"var(--mt)"}}>Redirection…</p></div>}
        {step==="otp"&&<>
          <div className="tag" style={{marginBottom:14}}>🔐 Vérification</div>
          <h3 style={{fontFamily:"Syne",fontSize:19,marginBottom:6}}>Vérifiez votre email</h3>
          <p style={{color:"var(--mt)",fontSize:13.5,marginBottom:8}}>Code envoyé à <strong style={{color:"var(--tx)"}}>{email}</strong></p>
          {DEMO&&<div className="alert a-info">🛠 Mode démo — entrez n'importe quel code à 6 chiffres</div>}
          {error&&<div className="alert a-err">⚠ {error}</div>}
          <OTPInput value={otp} onChange={setOtp}/>
          <button className="btn btn-g btn-full" onClick={verify} disabled={loading} style={{marginBottom:10}}>{loading?<Ic.Spin/>:"✅ Confirmer le code"}</button>
          <button className="btn btn-ghost btn-full btn-sm" onClick={()=>{setStep("email");setOtp("");setError("");}}>← Changer d'email</button>
          <p style={{textAlign:"center",color:"var(--mt)",fontSize:12,marginTop:10}}>{timer>0?`Renvoyer dans ${timer}s`:<span style={{color:"var(--g)",cursor:"pointer"}} onClick={send}>Renvoyer le code</span>}</p>
        </>}
        {step==="email"&&<>
          <div className="tag" style={{marginBottom:14}}>🚀 Inscription / Connexion</div>
          <h3 style={{fontFamily:"Syne",fontSize:19,marginBottom:6}}>Accéder à la plateforme</h3>
          <p style={{color:"var(--mt)",fontSize:13.5,marginBottom:16}}>Entrez votre email. Un code OTP est envoyé — aucun mot de passe. Compte sauvegardé définitivement.</p>
          {DEMO&&<div className="alert a-info">🛠 Mode démo — entrez n'importe quel email valide</div>}
          {error&&<div className="alert a-err">⚠ {error}</div>}
          <div className="inp-w" style={{marginBottom:14}}><Ic.Mail/><input className="inp" type="email" placeholder="votre@email.com" value={email} onChange={e=>{setEmail(e.target.value);setError("");}} onKeyDown={e=>e.key==="Enter"&&send()}/></div>
          <button className="btn btn-g btn-full" onClick={send} disabled={loading}>{loading?<Ic.Spin/>:<><Ic.Mail/> Recevoir mon code par email</>}</button>
          <p style={{color:"var(--mt)",fontSize:11.5,marginTop:10,textAlign:"center"}}>Votre email est sauvegardé pour vos prochaines connexions.</p>
        </>}
      </div>
    </div>
  );
}

/* ── Pay Modal ────────────────────────────────────────────── */
function PayModal({packKey,onClose,onPaid}){
  const pack=COURSES[packKey];
  const [method,setMethod]=useState(null);
  const [ref_,setRef]=useState("");
  const [step,setStep]=useState("choose");
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [code,setCode]=useState("");
  const [copied,setCopied]=useState(false);
  const methods=[{id:"wave",icon:"🌊",name:"Wave",num:"+221 77 20 97 384"},{id:"orange",icon:"🟠",name:"Orange Money",num:"+221 77 20 97 384"},{id:"whatsapp",icon:"💬",name:"Payer via WhatsApp"}];
  const validate=()=>{
    if(!ref_.trim()||ref_.trim().length<5){setError("Référence invalide (minimum 5 caractères)");return;}
    setLoading(true);setError("");
    setTimeout(()=>{const c=genCode();setCode(c);auth.addPaid(packKey);auth.update({pack:packKey});localStorage.setItem("bb_code_"+packKey,c);setStep("success");setLoading(false);onPaid(packKey);},2000);
  };
  if(step==="success")return(<div className="overlay"><div className="modal" style={{textAlign:"center"}}>
    <div style={{fontSize:50,marginBottom:12}}>🎊</div>
    <h3 style={{fontFamily:"Syne",fontSize:21,marginBottom:8}}>Paiement confirmé !</h3>
    <p style={{color:"var(--mt)",marginBottom:16,fontSize:14}}>Accès au <strong style={{color:"var(--tx)"}}>{pack.label}</strong> activé.</p>
    <div className="abox"><p style={{color:"var(--mt)",fontSize:12,marginBottom:6}}>🔑 Votre code d'accès</p><div className="code">{code}</div><p style={{color:"var(--mt)",fontSize:11,marginTop:6}}>Sauvegardez ce code</p></div>
    <button className="btn btn-ghost btn-sm" style={{marginBottom:10}} onClick={()=>{navigator.clipboard?.writeText(code);setCopied(true);}}><Ic.Copy/> {copied?"Copié !":"Copier"}</button>
    <button className="btn btn-g btn-full" onClick={onClose}>🚀 Accéder à mes cours</button>
  </div></div>);
  return(<div className="overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}>
    <button onClick={onClose} style={{position:"absolute",top:14,right:16,background:"none",border:"none",color:"var(--mt)",cursor:"pointer",fontSize:20}}>✕</button>
    {step==="choose"&&<>
      <div className="tag" style={{marginBottom:14}}>💳 Paiement sécurisé</div>
      <h3 style={{fontFamily:"Syne",fontSize:18,marginBottom:4}}>{pack.label}</h3>
      <div style={{fontFamily:"Syne",fontSize:30,fontWeight:800,color:"var(--g)",marginBottom:16}}>{pack.price}</div>
      <p style={{color:"var(--mt)",fontSize:13.5,marginBottom:14}}>Choisissez votre moyen de paiement :</p>
      {methods.map(m=><div key={m.id} className={`pay-m ${method===m.id?"sel":""}`} onClick={()=>setMethod(m.id)}><span style={{fontSize:26}}>{m.icon}</span><div><div style={{fontFamily:"Syne",fontWeight:700,fontSize:15}}>{m.name}</div>{m.num&&<div style={{color:"var(--mt)",fontSize:13}}>{m.num}</div>}</div>{method===m.id&&<div style={{marginLeft:"auto"}}><Ic.Chk/></div>}</div>)}
      <button className="btn btn-g btn-full" style={{marginTop:10}} disabled={!method} onClick={()=>{if(method==="whatsapp")window.open(WA+`%20—%20Pack%20${encodeURIComponent(pack.label)}`,"_blank");else setStep("instructions");}}>
        {method==="whatsapp"?<><Ic.Wa/> Contacter sur WhatsApp</>:"Continuer →"}
      </button>
    </>}
    {step==="instructions"&&<>
      <div className="tag" style={{marginBottom:14}}>📋 Instructions</div>
      <h3 style={{fontFamily:"Syne",fontSize:17,marginBottom:16}}>Envoyez {pack.price} via {method==="wave"?"Wave":"Orange Money"}</h3>
      {[{n:"1",t:`Ouvrez l'app ${method==="wave"?"Wave":"Orange Money"}`},{n:"2",t:`Envoyez exactement ${pack.price}`,num:"+221 77 20 97 384"},{n:"3",t:"Copiez la référence de transaction"},{n:"4",t:"Entrez la référence ci-dessous"}].map(({n,t,num})=><div key={n} style={{display:"flex",gap:12,marginBottom:14}}>
        <div className="pay-n">{n}</div>
        <div><p style={{fontWeight:600,fontSize:14,marginBottom:2}}>{t}</p>
          {num&&<div style={{display:"inline-flex",alignItems:"center",gap:8,background:"var(--s2)",border:"1px solid var(--gb)",borderRadius:8,padding:"8px 12px",marginTop:4}}>
            <span style={{fontFamily:"Syne",fontWeight:700}}>{num}</span>
            <button style={{background:"none",border:"none",color:"var(--g)",cursor:"pointer"}} onClick={()=>navigator.clipboard?.writeText(num.replace(/\s/g,""))}><Ic.Copy/></button>
          </div>}
        </div>
      </div>)}
      {error&&<div className="alert a-err">⚠ {error}</div>}
      <input className="inp" placeholder="Référence (ex: WV-2024-XXXXXX)" value={ref_} onChange={e=>{setRef(e.target.value);setError("");}} style={{marginBottom:10}}/>
      <button className="btn btn-g btn-full" onClick={validate} disabled={loading}>{loading?<><Ic.Spin/> Vérification…</>:"✅ Valider mon paiement"}</button>
      <button className="btn btn-ghost btn-sm btn-full" style={{marginTop:8}} onClick={()=>setStep("choose")}>← Retour</button>
      <div className="alert a-ok" style={{marginTop:10}}>🔒 En cas de problème, contactez Boubacar sur WhatsApp.</div>
    </>}
  </div></div>);
}

/* ── Dashboard ────────────────────────────────────────────── */
function Dashboard({session,onLogout,goHome}){
  const [active,setActive]=useState(null);
  const [payModal,setPayModal]=useState(null);
  const [done,setDone]=useState(auth.getDone());
  const paid=auth.getPaid();
  const pO=["vip","business","decouverte"];
  const activePack=session.pack||paid.find(p=>pO.includes(p))||null;
  const pd=activePack?COURSES[activePack]:null;
  const all=pd?pd.modules.flatMap((m,mi)=>m.lessons.map((l,li)=>({...l,id:`${mi}-${li}`}))):[]; 
  const prog=all.length>0?Math.round(done.filter(id=>all.find(l=>l.id===id)).length/all.length*100):0;
  const toggle=id=>{const n=done.includes(id)?done.filter(x=>x!==id):[...done,id];setDone(n);auth.setDone(n);};
  const onPaid=pk=>{auth.update({pack:pk});window.location.reload();};
  const ad=(()=>{if(!active||!pd)return null;const[mi,li]=active.split("-").map(Number);return{mod:pd.modules[mi],les:pd.modules[mi]?.lessons[li],mi,li};})();

  return(<div style={{minHeight:"100vh",background:"var(--bg)"}}>
    <div style={{background:"rgba(7,6,10,.95)",borderBottom:"1px solid var(--gb)",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,position:"sticky",top:0,zIndex:200}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <button className="btn btn-ghost btn-sm" onClick={goHome}><Ic.Home/> Accueil</button>
        <span className="logo" style={{fontSize:16}}>Buzzer<span>Business</span></span>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <span style={{color:"var(--mt)",fontSize:13,display:"flex",alignItems:"center",gap:6}}><Ic.User/><span className="hide-sm">{session.email}</span></span>
        {activePack&&<span className="tag">{COURSES[activePack]?.label}</span>}
        <button className="btn btn-ghost btn-sm" onClick={onLogout}><Ic.Out/> Déconnexion</button>
      </div>
    </div>

    {!pd?(<div className="wrap" style={{paddingTop:44,paddingBottom:80}}>
      <div style={{textAlign:"center",marginBottom:44}}>
        <div style={{fontSize:44,marginBottom:14}}>👋</div>
        <h2 style={{fontFamily:"Syne",fontSize:26,marginBottom:8}}>Bienvenue, {session.email.split("@")[0]} !</h2>
        <p style={{color:"var(--mt)",maxWidth:480,margin:"0 auto"}}>Choisissez un pack pour accéder à vos cours immédiatement.</p>
      </div>
      <div className="g3" style={{maxWidth:980,margin:"0 auto"}}>
        {["decouverte","business","vip"].map(pk=>{const p=COURSES[pk];const ip=paid.includes(pk);return(<div key={pk} className={`card ${pk==="business"?"feat":""}`} style={{display:"flex",flexDirection:"column"}}>
          {pk==="business"&&<div className="feat-badge">⭐ Le plus populaire</div>}
          <h3 style={{fontFamily:"Syne",fontSize:17,fontWeight:700,marginBottom:8,marginTop:pk==="business"?10:0}}>{p.label}</h3>
          <div style={{fontFamily:"Syne",fontSize:32,fontWeight:800,color:"var(--g)",marginBottom:10}}>{p.price}</div>
          <p style={{color:"var(--mt)",fontSize:13,marginBottom:14}}>{p.modules.length} modules · {p.modules.reduce((a,m)=>a+m.lessons.length,0)} leçons</p>
          <div style={{flex:1}}/>
          {ip?<button className="btn btn-g btn-full" onClick={()=>{auth.update({pack:pk});window.location.reload();}}>✅ Accéder aux cours</button>
            :<button className="btn btn-g btn-full" onClick={()=>setPayModal(pk)}>💳 Payer {p.price}</button>}
        </div>);})}
      </div>
    </div>):(
      <div className="m-wrap">
        <div className="sidebar">
          <div style={{padding:"16px 20px",borderBottom:"1px solid var(--gb)"}}>
            <div style={{fontFamily:"Syne",fontWeight:700,fontSize:13,color:"var(--g)",marginBottom:6}}>{pd.label}</div>
            <div style={{display:"flex",alignItems:"center",gap:8}}><div style={{flex:1,height:4,background:"var(--s2)",borderRadius:2}}><div style={{width:`${prog}%`,height:"100%",background:`linear-gradient(90deg,var(--g),var(--g2))`,borderRadius:2,transition:".5s"}}/></div><span style={{fontSize:11,color:"var(--mt)",fontWeight:700}}>{prog}%</span></div>
            <p style={{fontSize:11,color:"var(--mt)",marginTop:4}}>{done.filter(id=>all.find(l=>l.id===id)).length}/{all.length} leçons</p>
          </div>
          <div className="sb-i on" onClick={()=>setActive(null)}><Ic.Home/> Vue d'ensemble</div>
          {pd.modules.map((mod,mi)=><div key={mi}><div className="sb-s">{mod.title.replace(/Module \d+ — /,"")}</div>{mod.lessons.map((les,li)=>{const id=`${mi}-${li}`;return(<div key={li} className={`sb-l ${active===id?"on":""}`} onClick={()=>setActive(id)}>{done.includes(id)?"✅ ":"○ "}{les.title}</div>);})}</div>)}
        </div>
        <div className="m-main">
          {!active?(<div>
            <div className="tag" style={{marginBottom:14}}>🎓 Espace Formation</div>
            <h2 style={{fontFamily:"Syne",fontSize:26,fontWeight:800,marginBottom:8}}>Votre formation</h2>
            <p style={{color:"var(--mt)",marginBottom:22}}><strong style={{color:"var(--tx)"}}>{all.length} leçons</strong> en <strong style={{color:"var(--tx)"}}>{pd.modules.length} modules</strong>.</p>
            <div className="card" style={{maxWidth:540,marginBottom:20}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{fontFamily:"Syne",fontWeight:700}}>Progression</span><span style={{color:"var(--g)",fontFamily:"Syne",fontWeight:800}}>{prog}%</span></div>
              <div style={{height:8,background:"var(--s2)",borderRadius:4}}><div style={{width:`${prog}%`,height:"100%",background:`linear-gradient(90deg,var(--g),var(--g2))`,borderRadius:4,transition:"1s"}}/></div>
            </div>
            {pd.modules.map((mod,mi)=><div key={mi} className="card" style={{cursor:"pointer",marginBottom:10}} onClick={()=>setActive(`${mi}-0`)}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:38,height:38,borderRadius:9,background:`linear-gradient(135deg,var(--g),var(--g2))`,display:"flex",alignItems:"center",justifyContent:"center",color:"#07060A",fontFamily:"Syne",fontWeight:800,fontSize:15,flexShrink:0}}>{mi+1}</div>
                <div style={{flex:1}}><div style={{fontFamily:"Syne",fontWeight:700,fontSize:14}}>{mod.title}</div><div style={{color:"var(--mt)",fontSize:12,marginTop:2}}>{mod.lessons.length} leçon{mod.lessons.length>1?"s":""}</div></div>
                <span style={{color:"var(--g)"}}>→</span>
              </div>
            </div>)}
            <div className="card" style={{maxWidth:540,marginTop:18,background:"rgba(34,197,94,.05)",borderColor:"rgba(34,197,94,.2)"}}>
              <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:10}}><span style={{fontSize:26}}>💬</span><div><div style={{fontFamily:"Syne",fontWeight:700}}>Support Boubacar</div><div style={{color:"var(--mt)",fontSize:13}}>Réponse sous 1h sur WhatsApp.</div></div></div>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{background:"var(--grn)",color:"#fff"}}><Ic.Wa/> Contacter Boubacar</a>
            </div>
          </div>):ad&&(<div>
            <p style={{color:"var(--mt)",fontSize:13,marginBottom:6}}>{ad.mod.title}</p>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:12,marginBottom:20,flexWrap:"wrap"}}>
              <h2 style={{fontFamily:"Syne",fontSize:22,fontWeight:800}}>{ad.les.title}</h2>
              <button className={`btn btn-sm ${done.includes(active)?"btn-ghost":"btn-g"}`} onClick={()=>toggle(active)}>{done.includes(active)?"↩ Non terminé":"✅ Terminé"}</button>
            </div>
            <div className="card" style={{marginBottom:22}}><div className="md" dangerouslySetInnerHTML={{__html:renderMD(ad.les.content)}}/></div>
            <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
              {(()=>{const{mi,li}=ad;const prev=li>0?`${mi}-${li-1}`:mi>0?`${mi-1}-${pd.modules[mi-1].lessons.length-1}`:null;const next=li<ad.mod.lessons.length-1?`${mi}-${li+1}`:mi<pd.modules.length-1?`${mi+1}-0`:null;return(<>{prev?<button className="btn btn-ghost btn-sm" onClick={()=>setActive(prev)}>← Précédent</button>:<div/> }{next&&<button className="btn btn-g btn-sm" onClick={()=>{if(!done.includes(active))toggle(active);setActive(next);}}>Suivant →</button>}</>);})()}
            </div>
          </div>)}
        </div>
      </div>
    )}
    {payModal&&<PayModal packKey={payModal} onClose={()=>setPayModal(null)} onPaid={onPaid}/>}
  </div>);
}

/* ── Landing ──────────────────────────────────────────────── */
function Landing({session,openAuth,onLogout,openDash}){
  const [faqOpen,setFaqOpen]=useState(null);
  const [payModal,setPayModal]=useState(null);

  const faqs=[
    {q:"Combien de temps dure la formation ?",a:"90 jours d'accès illimité. Vous progressez à votre rythme, 24h/24, depuis votre téléphone."},
    {q:"Puis-je vraiment gagner de l'argent avec mon téléphone ?",a:"Oui ! 100 % de nos étudiants utilisent uniquement leur téléphone. Créer des sites, gérer des clients, recevoir des paiements — tout depuis mobile."},
    {q:"Que se passe-t-il si je n'arrive pas à suivre ?",a:"Boubacar est disponible sur WhatsApp pour répondre à toutes vos questions. Aucun étudiant n'est laissé sans aide."},
    {q:"Y a-t-il une garantie de remboursement ?",a:"Oui ! Remboursement intégral dans les 7 premiers jours, sans conditions ni questions."},
    {q:"Comment accéder aux cours après le paiement ?",a:"Immédiatement. Vous recevez un code d'accès unique et votre espace cours s'ouvre automatiquement après validation."},
    {q:"Combien de temps avant mes premiers revenus ?",a:"2 à 6 semaines selon votre engagement. Certains étudiants font leur première vente en 10 jours."},
  ];

  const packs=[
    {key:"decouverte",old:"10 000 FCFA",items:["Introduction à l'IA","Créer un site web mobile","Profil professionnel","Automatisations","Ebook Business offert"]},
    {key:"business",old:"25 000 FCFA",feat:true,items:["Tout le Pack Découverte","Tunnel de vente complet","Stratégie TikTok & WhatsApp","7 méthodes clients","Création de logo","Support personnalisé"]},
    {key:"vip",old:"50 000 FCFA",items:["Tout le Pack Business","Facebook & Instagram Ads","Plan 90 jours","Mindset entrepreneur","Coaching privé WhatsApp","Suivi 30 jours"]},
  ];

  return(<>
    <a href={WA} target="_blank" rel="noopener noreferrer" className="fwa"><Ic.Wa/></a>

    {/* HEADER */}
    <header className="hdr">
      <div className="wrap hdr-in">
        <div className="logo" onClick={openDash}>Buzzer<span>Business</span></div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <a href={IG} target="_blank" rel="noopener noreferrer" className="hide-sm" style={{color:"var(--mt)",display:"flex",alignItems:"center",gap:6,fontSize:13}}><Ic.Ig/> @Buzzerrb</a>
          {session?(<><button className="btn btn-g btn-sm" onClick={openDash}><Ic.Book/> Mes cours</button><button className="btn btn-ghost btn-sm" onClick={onLogout}><Ic.Out/></button></>)
            :<button className="btn btn-g btn-sm" onClick={openAuth}><Ic.User/> Se connecter</button>}
        </div>
      </div>
    </header>

    {/* ══ HERO ══════════════════════════════════════════════ */}
    <div className="hero">
      {/* Background decoration */}
      <div className="hero-mesh">
        <div className="grid-lines"/>
        <div className="blob blob1"/>
        <div className="blob blob2"/>
        <div className="blob blob3"/>
      </div>

      <div className="wrap hero-content">
        <div className="g2" style={{gap:56}}>
          {/* Left */}
          <div className="fu">
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
              <div className="pill"><span className="dot"/><span>Formation disponible maintenant</span></div>
            </div>
            <div className="tag" style={{marginBottom:18}}>✨ Formateur Certifié IA · 500+ étudiants</div>
            <div className="div"/>
            <h1 className="big" style={{fontSize:52,fontWeight:800,marginBottom:16}}>
              Crée un{" "}
              <span style={{color:"var(--g)",display:"inline-block"}}>business en ligne</span>{" "}
              rentable avec ton téléphone
            </h1>
            <p style={{color:"var(--mt)",marginBottom:28,fontSize:16,lineHeight:1.75}}>
              Sans diplôme · Sans expérience · Sans coder<br/>
              De 0 à tes premiers revenus en <strong style={{color:"var(--tx)"}}>90 jours garantis</strong>
            </p>
            <div style={{display:"flex",flexWrap:"wrap",gap:12,marginBottom:32}}>
              {session?<button className="btn btn-g" style={{fontSize:15,padding:"14px 28px"}} onClick={openDash}><Ic.Book/> Accéder à mes cours</button>
                :<button className="btn btn-g" style={{fontSize:15,padding:"14px 28px"}} onClick={openAuth}><Ic.User/> Créer mon compte gratuit</button>}
              <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-o" style={{fontSize:15,padding:"13px 26px"}}><Ic.Wa/> WhatsApp</a>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
              {["500+ étudiants","95 % de satisfaction","Garantie 7 jours","100% mobile"].map(t=><div key={t} style={{display:"flex",alignItems:"center",gap:7,fontSize:13,fontWeight:600,background:"rgba(255,255,255,.04)",border:"1px solid var(--gb)",padding:"7px 14px",borderRadius:100}}><Ic.Chk/>{t}</div>)}
            </div>
          </div>

          {/* Right — visual cards (no images) */}
          <div className="hide-sm" style={{position:"relative",display:"flex",flexDirection:"column",gap:14}}>
            {/* Main card */}
            <div className="float-card" style={{borderColor:"rgba(201,151,59,.35)"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
                <span style={{fontFamily:"Syne",fontWeight:700,fontSize:15}}>🤖 IA + Business Digital</span>
                <span className="tag">EN DIRECT</span>
              </div>
              <div className="ai-grid">
                {[["🧠","ChatGPT"],["🎨","Canva AI"],["🌐","Sites web"],["📱","Mobile"],["💰","Revenus"],["📊","Analytics"]].map(([e,l])=>(
                  <div key={l} className="ai-item"><div style={{fontSize:22,marginBottom:6}}>{e}</div><div style={{fontSize:11,color:"var(--mt)",fontWeight:600}}>{l}</div></div>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div className="float-card" style={{textAlign:"center"}}>
                <div style={{fontFamily:"Syne",fontSize:32,fontWeight:800,color:"var(--g)"}}>500+</div>
                <div style={{color:"var(--mt)",fontSize:13}}>Étudiants formés</div>
              </div>
              <div className="float-card" style={{textAlign:"center"}}>
                <div style={{fontFamily:"Syne",fontSize:32,fontWeight:800,color:"var(--g)"}}>100M+</div>
                <div style={{color:"var(--mt)",fontSize:13}}>FCFA générés</div>
              </div>
            </div>

            {/* Live student */}
            <div className="float-card" style={{display:"flex",alignItems:"center",gap:14}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--g),var(--g2))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,color:"#07060A",fontSize:18,flexShrink:0}}>A</div>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:14}}>Amadou vient de rejoindre</div>
                <div style={{color:"var(--mt)",fontSize:12}}>il y a 3 minutes · Pack Business</div>
              </div>
              <span style={{fontSize:20}}>🎉</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* ══ AI SECTION ════════════════════════════════════════ */}
    <section className="s-dim">
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:52}}>
          <div className="div" style={{margin:"0 auto 16px"}}/>
          <div className="tag" style={{margin:"0 auto 14px",display:"flex",width:"fit-content"}}>🤖 Intelligence Artificielle</div>
          <h2 style={{fontSize:38,fontWeight:800,marginBottom:12}}>L'IA au service de ton business</h2>
          <p style={{color:"var(--mt)",maxWidth:560,margin:"0 auto",fontSize:15}}>Maîtrise les outils IA les plus puissants pour créer, automatiser et vendre — depuis ton téléphone.</p>
        </div>
        <div className="g3">
          {[
            {ico:"🧠",title:"Intelligence Artificielle",desc:"ChatGPT, Canva AI, Gamma — génère du contenu, des visuels et des stratégies en quelques secondes.",items:["Rédaction automatique","Génération de visuels","Stratégie marketing IA"]},
            {ico:"📱",title:"Business 100% Mobile",desc:"Créez des sites, gérez vos clients et recevez des paiements — uniquement avec votre téléphone.",items:["Site web sans coder","Paiements digitaux","Gestion clients mobile"]},
            {ico:"🚀",title:"Revenus Automatisés",desc:"Mettez en place des systèmes qui génèrent des revenus même quand vous dormez.",items:["Tunnel de vente WhatsApp","Publication automatique","Suivi client automatisé"]},
          ].map(({ico,title,desc,items})=>(
            <div key={title} className="card" style={{display:"flex",flexDirection:"column",gap:0}}>
              <div style={{fontSize:40,marginBottom:16}}>{ico}</div>
              <h3 style={{fontFamily:"Syne",fontSize:18,fontWeight:700,marginBottom:10}}>{title}</h3>
              <p style={{color:"var(--mt)",fontSize:14,lineHeight:1.7,marginBottom:16}}>{desc}</p>
              <div style={{marginTop:"auto",display:"flex",flexDirection:"column",gap:7}}>
                {items.map(it=><div key={it} style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"var(--mt)"}}><Ic.Chk/>{it}</div>)}
              </div>
            </div>
          ))}
        </div>

        {/* Tools strip */}
        <div style={{marginTop:36,display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
          {["ChatGPT","Canva AI","Gamma.app","Google Gemini","Notion AI","Meta AI","Midjourney","ElevenLabs"].map(t=>(
            <div key={t} style={{background:"var(--s2)",border:"1px solid var(--gb)",borderRadius:100,padding:"7px 16px",fontSize:12.5,fontWeight:600,color:"var(--mt)",display:"flex",alignItems:"center",gap:6}}>
              <span style={{color:"var(--g)"}}>✦</span>{t}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ══ HOW IT WORKS ══════════════════════════════════════ */}
    <section className="s-dark">
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:52}}>
          <div className="div" style={{margin:"0 auto 16px"}}/>
          <h2 style={{fontSize:38,fontWeight:800,marginBottom:12}}>Comment ça marche ?</h2>
          <p style={{color:"var(--mt)"}}>4 étapes pour passer de débutant à entrepreneur digital</p>
        </div>
        <div className="g4">
          {[
            {s:"01",i:"📝",t:"Inscrivez-vous",d:"Créez votre compte gratuit en 30 secondes avec votre email"},
            {s:"02",i:"💳",t:"Choisissez un pack",d:"Payez via Wave ou Orange Money, recevez votre code d'accès"},
            {s:"03",i:"🎓",t:"Suivez les cours",d:"Accédez à tout votre contenu depuis votre téléphone, 24h/24"},
            {s:"04",i:"💰",t:"Générez des revenus",d:"Appliquez les stratégies et touchez vos premiers clients"},
          ].map(({s,i,t,d})=>(
            <div key={s} className="card" style={{textAlign:"center",padding:"30px 20px",position:"relative"}}>
              <div style={{fontFamily:"Syne",fontSize:11,fontWeight:700,color:"var(--gb)",letterSpacing:2,marginBottom:12}}>ÉTAPE {s}</div>
              <div style={{fontSize:38,marginBottom:14}}>{i}</div>
              <h3 style={{fontFamily:"Syne",fontSize:16,fontWeight:700,marginBottom:8}}>{t}</h3>
              <p style={{color:"var(--mt)",fontSize:13.5,lineHeight:1.7}}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ══ PROBLEM ══════════════════════════════════════════ */}
    <section className="s-dim">
      <div className="wrap">
        <div className="g2">
          {/* Visual block */}
          <div className="hide-sm">
            <div style={{background:"var(--s2)",border:"1px solid var(--gb)",borderRadius:20,padding:32,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:-60,right:-60,width:200,height:200,borderRadius:"50%",background:"radial-gradient(circle,rgba(239,68,68,.15) 0%,transparent 70%)"}}/>
              <h3 style={{fontFamily:"Syne",fontSize:20,fontWeight:700,marginBottom:24,color:"var(--tx)"}}>La réalité aujourd'hui</h3>
              {[
                {pct:"73%",label:"des jeunes cherchent un emploi sans succès"},
                {pct:"89%",label:"n'ont pas accès aux formations adaptées"},
                {pct:"95%",label:"ignorent le potentiel du business digital"},
              ].map(({pct,label})=>(
                <div key={pct} style={{marginBottom:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <span style={{fontSize:13,color:"var(--mt)"}}>{label}</span>
                    <span style={{fontFamily:"Syne",fontWeight:800,color:"var(--g)",fontSize:14}}>{pct}</span>
                  </div>
                  <div style={{height:5,background:"var(--s1)",borderRadius:3}}>
                    <div style={{width:pct,height:"100%",background:"linear-gradient(90deg,rgba(239,68,68,.6),rgba(239,68,68,.3))",borderRadius:3}}/>
                  </div>
                </div>
              ))}
              <div style={{marginTop:24,padding:"14px 18px",background:"var(--gp)",border:"1px solid var(--gb)",borderRadius:12}}>
                <p style={{color:"var(--g)",fontFamily:"Syne",fontWeight:700,fontSize:14}}>💡 La solution existe. Elle s'appelle Buzzer Business.</p>
              </div>
            </div>
          </div>
          <div>
            <div className="div"/>
            <h2 style={{fontSize:36,fontWeight:800,marginBottom:22}}>Le problème que tu affrontes</h2>
            {[
              {n:"1",t:"Chômage et manque d'opportunités",d:"Beaucoup de jeunes talentueux n'ont pas accès aux bonnes opportunités d'emploi"},
              {n:"2",t:"Difficultés financières",d:"Les ressources limitées rendent difficile la création d'une entreprise traditionnelle"},
              {n:"3",t:"Manque de formation adaptée",d:"Les formations classiques ne préparent pas aux réalités du business digital"},
            ].map(({n,t,d})=>(
              <div key={n} style={{display:"flex",gap:14,marginBottom:20}}>
                <div style={{width:44,height:44,borderRadius:9,background:"linear-gradient(135deg,var(--g),var(--g2))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,color:"#07060A",fontSize:18,flexShrink:0}}>{n}</div>
                <div><h3 style={{fontFamily:"Syne",fontSize:16,fontWeight:700,marginBottom:4}}>{t}</h3><p style={{color:"var(--mt)",fontSize:14}}>{d}</p></div>
              </div>
            ))}
            <p style={{color:"var(--g)",fontWeight:700,marginTop:18,fontSize:15}}>Mais il existe une solution… ↓</p>
          </div>
        </div>
      </div>
    </section>

    {/* ══ SOLUTION ══════════════════════════════════════════ */}
    <section className="s-dark">
      <div className="wrap">
        <div className="g2">
          <div>
            <div className="div"/>
            <h2 style={{fontSize:36,fontWeight:800,marginBottom:12}}>La solution : Buzzer Business</h2>
            <p style={{color:"var(--mt)",marginBottom:24,fontSize:15,lineHeight:1.8}}>Une formation complète pour créer un revenu stable en ligne depuis votre téléphone — guidé par Boubacar, étape par étape.</p>
            {[
              {t:"Intelligence Artificielle maîtrisée",d:"ChatGPT, Canva AI et tous les outils pour automatiser"},
              {t:"Site web depuis ton téléphone",d:"Professionnel, rapide, sans coder"},
              {t:"Stratégie marketing qui convertit",d:"TikTok, WhatsApp, Instagram — méthodes prouvées"},
              {t:"Revenus dès les 30 premiers jours",d:"Tunnel de vente + prospection + premiers clients"},
            ].map(({t,d})=>(
              <div key={t} style={{display:"flex",gap:12,marginBottom:16,padding:"14px 16px",background:"var(--s1)",border:"1px solid var(--gb)",borderRadius:12,transition:".2s"}}>
                <Ic.Zap/><div><h4 style={{fontFamily:"Syne",fontWeight:700,marginBottom:2,fontSize:14.5}}>{t}</h4><p style={{color:"var(--mt)",fontSize:13}}>{d}</p></div>
              </div>
            ))}
            <button className="btn btn-g" style={{marginTop:10}} onClick={session?openDash:openAuth}>
              {session?<><Ic.Book/> Accéder à mes cours</>:<><Ic.User/> Commencer maintenant</>}
            </button>
          </div>
          {/* Right — content preview */}
          <div className="hide-sm">
            <div style={{background:"var(--s1)",border:"1px solid var(--gb)",borderRadius:20,padding:28}}>
              <div style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:18,display:"flex",alignItems:"center",gap:8}}><span>📚</span> Contenu de la formation</div>
              {[
                {m:"Module 1",t:"Introduction au Business Digital",done:true},
                {m:"Module 2",t:"Intelligence Artificielle",done:true},
                {m:"Module 3",t:"Créer un site web mobile",done:false},
                {m:"Module 4",t:"Tunnel de vente",done:false},
                {m:"Module 5",t:"Trouver des clients",done:false},
                {m:"Module 6",t:"Publicité & Visibilité",done:false},
                {m:"Module 7",t:"Plan 90 jours & Mindset",done:false},
              ].map(({m,t,done})=>(
                <div key={m} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid var(--gb)"}}>
                  <div style={{width:24,height:24,borderRadius:"50%",background:done?"var(--g)":"var(--s2)",border:`1px solid ${done?"var(--g)":"var(--gb)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    {done&&<Ic.Chk c="#07060A"/>}
                  </div>
                  <div><div style={{fontSize:11,color:"var(--g)",fontWeight:700,marginBottom:2}}>{m}</div><div style={{fontSize:13.5,fontWeight:500}}>{t}</div></div>
                </div>
              ))}
              <div style={{marginTop:14,padding:"12px",background:"var(--gp)",borderRadius:10,textAlign:"center"}}>
                <span style={{fontFamily:"Syne",fontWeight:700,color:"var(--g)",fontSize:13}}>🔒 Accès complet après inscription</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ══ PRICING ══════════════════════════════════════════ */}
    <section className="s-dim">
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:48}}>
          <div className="div" style={{margin:"0 auto 16px"}}/>
          <h2 style={{fontSize:38,fontWeight:800,marginBottom:10}}>Nos Packs de Formation</h2>
          <p style={{color:"var(--mt)"}}>Choisissez votre pack · Accès immédiat après paiement</p>
        </div>
        <div className="g3" style={{maxWidth:1020,margin:"0 auto 32px",alignItems:"stretch"}}>
          {packs.map(({key,old,feat,items})=>{const p=COURSES[key];return(
            <div key={key} className={`card ${feat?"feat":""}`} style={{display:"flex",flexDirection:"column"}}>
              {feat&&<div className="feat-badge">⭐ Le plus populaire</div>}
              <div style={{marginBottom:18,marginTop:feat?12:0}}>
                <h3 style={{fontFamily:"Syne",fontSize:18,fontWeight:700,marginBottom:8}}>{p.label}</h3>
                <p style={{color:"var(--mt)",fontSize:12,textDecoration:"line-through",marginBottom:2}}>{old}</p>
                <p style={{fontFamily:"Syne",fontSize:36,fontWeight:800,color:"var(--g)",lineHeight:1}}>{p.price}</p>
                <p style={{color:"var(--mt)",fontSize:12,marginTop:5}}>{p.modules.length} modules · {p.modules.reduce((a,m)=>a+m.lessons.length,0)} leçons complètes</p>
              </div>
              <ul className="chk-list" style={{flex:1,marginBottom:22}}>
                {items.map(it=><li key={it}><Ic.Chk/><span style={{fontSize:13.5,color:"var(--mt)"}}>{it}</span></li>)}
              </ul>
              <button className="btn btn-g btn-full" onClick={()=>session?setPayModal(key):openAuth()}>
                {session?`💳 Payer ${p.price}`:"🔐 Se connecter pour acheter"}
              </button>
            </div>
          );})}
        </div>
        <div className="promo">
          <h3 style={{fontFamily:"Syne",fontSize:20,fontWeight:800,marginBottom:10}}>🔥 Offre Spéciale de Lancement</h3>
          <p style={{color:"var(--mt)",marginBottom:12,fontSize:15}}><strong style={{color:"var(--tx)"}}>Places limitées.</strong> Les prix augmentent dès la fin du lancement.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" style={{color:"var(--g)",fontWeight:700}}>WhatsApp : +221 77 20 97 384</a>
        </div>
      </div>
    </section>

    {/* ══ TRUST ════════════════════════════════════════════ */}
    <section className="s-dark">
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:48}}>
          <div className="div" style={{margin:"0 auto 16px"}}/>
          <h2 style={{fontSize:38,fontWeight:800,marginBottom:10}}>Ils ont changé leur vie</h2>
          <p style={{color:"var(--mt)"}}>Boubacar Sene et son équipe s'engagent dans votre réussite</p>
        </div>

        {/* Boubacar */}
        <div className="g2" style={{marginBottom:40}}>
          <div className="card">
            <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
              <div style={{width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,var(--g),var(--g2))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Syne",fontWeight:800,color:"#07060A",fontSize:26,flexShrink:0}}>B</div>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8}}><Ic.Award/><h3 style={{fontFamily:"Syne",fontSize:19,fontWeight:700}}>Boubacar Sene</h3></div>
                <p style={{color:"var(--g)",fontSize:13}}>Formateur Certifié IA · Entrepreneur Digital</p>
              </div>
            </div>
            <p style={{color:"var(--mt)",marginBottom:14,fontSize:14.5,lineHeight:1.8}}>Plus de 5 ans d'expérience en business digital. Il a aidé des centaines de jeunes à créer leurs premiers revenus en ligne avec rien d'autre que leur téléphone et leur motivation.</p>
            <div style={{display:"flex",gap:14}}>
              <a href={IG} target="_blank" rel="noopener noreferrer" style={{color:"var(--g)",fontWeight:700,fontSize:13,display:"flex",gap:5,alignItems:"center"}}><Ic.Ig/> @Buzzerrb</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" style={{color:"var(--g)",fontWeight:700,fontSize:13,display:"flex",gap:5,alignItems:"center"}}><Ic.Wa/> WhatsApp</a>
            </div>
          </div>

          {/* Testimonials */}
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {[
              {t:"Grâce à Buzzer Business, j'ai créé mon premier site web et généré 500 000 FCFA en 3 mois. Je recommande à 100 % !",n:"Amadou D.",loc:"Dakar, Sénégal"},
              {t:"La formation est claire, pratique et l'accompagnement de Boubacar est exceptionnel. J'ai eu mes premiers clients après 2 semaines.",n:"Fatou K.",loc:"Kaolack, Sénégal"},
            ].map(({t,n,loc})=>(
              <div key={n} className="testi">
                <div style={{display:"flex",gap:2,marginBottom:10}}>{[1,2,3,4,5].map(i=><Ic.Star key={i}/>)}</div>
                <p style={{color:"var(--mt)",fontSize:14.5,fontStyle:"italic",marginBottom:14,lineHeight:1.75}}>"{t}"</p>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div className="avatar">{n[0]}</div>
                  <div><div style={{fontWeight:700,fontSize:13}}>{n}</div><div style={{color:"var(--mt)",fontSize:12}}>{loc}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="g3">
          <div className="stat"><div className="stat-n"><Counter target={500} suffix="+"/></div><p style={{color:"var(--mt)",fontWeight:600,marginTop:10}}>Étudiants formés</p></div>
          <div className="stat"><div className="stat-n"><Counter target={95} suffix="%"/></div><p style={{color:"var(--mt)",fontWeight:600,marginTop:10}}>Taux de satisfaction</p></div>
          <div className="stat"><div className="stat-n shimmer">100M+</div><p style={{color:"var(--mt)",fontWeight:600,marginTop:10}}>FCFA générés</p></div>
        </div>
      </div>
    </section>

    {/* ══ FAQ ══════════════════════════════════════════════ */}
    <section className="s-dim">
      <div className="wrap">
        <div style={{textAlign:"center",marginBottom:42}}>
          <div className="div" style={{margin:"0 auto 16px"}}/>
          <h2 style={{fontSize:36,fontWeight:800,marginBottom:10}}>Questions Fréquentes</h2>
          <p style={{color:"var(--mt)"}}>Tout ce qu'il faut savoir avant de commencer</p>
        </div>
        <div style={{maxWidth:720,margin:"0 auto"}}>
          {faqs.map((item,i)=>(
            <div key={i} className="faq">
              <button className="faq-btn" onClick={()=>setFaqOpen(faqOpen===i?null:i)}><span>{item.q}</span><Ic.Chev open={faqOpen===i}/></button>
              {faqOpen===i&&<div className="faq-body">{item.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ══ CTA FINAL ════════════════════════════════════════ */}
    <section className="cta-sec">
      <div className="cta-blob"/>
      <div className="wrap" style={{textAlign:"center",padding:"80px 24px",position:"relative",zIndex:1}}>
        <div className="tag" style={{margin:"0 auto 20px",display:"flex",width:"fit-content"}}>🚀 Rejoignez la formation</div>
        <h2 style={{fontSize:42,fontWeight:800,marginBottom:14}}>Prêt à transformer ta vie ?</h2>
        <p style={{color:"var(--mt)",fontSize:16,maxWidth:500,margin:"0 auto 32px",lineHeight:1.8}}>Rejoins les centaines de jeunes qui ont commencé leur parcours vers la liberté financière</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:14,justifyContent:"center",marginBottom:28}}>
          <button className="btn btn-g" style={{fontSize:16,padding:"15px 32px"}} onClick={session?openDash:openAuth}>
            {session?<><Ic.Book/> Accéder à mes cours</>:<><Ic.User/> Créer mon compte gratuit</>}
          </button>
          <a href={IG} target="_blank" rel="noopener noreferrer" className="btn btn-o" style={{fontSize:16,padding:"14px 30px"}}><Ic.Ig/> Suivre sur Instagram</a>
        </div>
        <p style={{color:"var(--mt)",fontSize:12}}>Contact : +221 77 20 97 384 · Instagram : @Buzzerrb</p>
      </div>
    </section>

    {payModal&&<PayModal packKey={payModal} onClose={()=>setPayModal(null)} onPaid={pk=>{setPayModal(null);openDash();}}/>}
  </>);
}

/* ── Root ─────────────────────────────────────────────────── */
export default function App(){
  const [page,setPage]=useState("landing");
  const [session,setSession]=useState(null);
  const [authOpen,setAuthOpen]=useState(false);
  useEffect(()=>{
    const el=document.createElement("style");el.textContent=CSS;document.head.appendChild(el);
    const s=auth.getSession();if(s)setSession(s);
    return()=>document.head.removeChild(el);
  },[]);
  const handleAuth=s=>{setSession(s);setPage("dashboard");};
  const handleLogout=()=>{auth.signOut();setSession(null);setPage("landing");};
  const openDash=()=>{if(session)setPage("dashboard");else setAuthOpen(true);};
  if(page==="dashboard"&&session)return <Dashboard session={session} onLogout={handleLogout} goHome={()=>setPage("landing")}/>;
  return(<><Landing session={session} openAuth={()=>setAuthOpen(true)} onLogout={handleLogout} openDash={openDash}/>{authOpen&&<AuthModal close={()=>setAuthOpen(false)} onAuth={handleAuth}/>}</>);
}
