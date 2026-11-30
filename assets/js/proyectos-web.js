/* Projectes en directe des de la Intranet de Logos (SQL-134 · web_proyectos).
   Ús: <div data-proyectos-web data-entidad="logos"></div>  (o "joves")
   Només rep xifres sumades i textos públics que l'administració ha marcat «Publicar al web».
   Si no hi ha projectes publicats o no es pot carregar, el bloc no es mostra. */
(function () {
  "use strict";
  var box = document.querySelector("[data-proyectos-web]");
  if (!box || !window.fetch) return;
  var U = "https://foxtlpyfedwsvttzorql.supabase.co", K = "sb_publishable_Ght82ml0pvg0_nQvunlXVA_u0WjRscq";
  var ent = box.getAttribute("data-entidad") || "logos";
  var lang = (document.documentElement.lang || "ca").slice(0, 2);
  var loc = { ca: "ca-ES", es: "es-ES", en: "en-GB", fr: "fr-FR", ar: "ar" }[lang] || "ca-ES";
  var T = {
    ca: { eb: "En directe", h: "Els nostres projectes, en xifres", p: "Dades actualitzades automàticament des de la nostra Intranet. Només xifres totals, mai dades personals.", per: "persones ateses", act: "actuacions", hor: "hores d'atenció", ins: "insercions", on: "En curs", off: "Finalitzat", from: "Des de", to: "fins a", lt5: "menys de 5" },
    es: { eb: "En directo", h: "Nuestros proyectos, en cifras", p: "Datos actualizados automáticamente desde nuestra Intranet. Solo cifras totales, nunca datos personales.", per: "personas atendidas", act: "actuaciones", hor: "horas de atención", ins: "inserciones", on: "En curso", off: "Finalizado", from: "Desde", to: "hasta", lt5: "menos de 5" },
    en: { eb: "Live", h: "Our projects in figures", p: "Updated automatically from our Intranet. Totals only, never personal data.", per: "people supported", act: "actions", hor: "hours of support", ins: "placements", on: "Ongoing", off: "Completed", from: "From", to: "to", lt5: "fewer than 5" },
    fr: { eb: "En direct", h: "Nos projets en chiffres", p: "Données mises à jour automatiquement depuis notre Intranet. Uniquement des totaux, jamais de données personnelles.", per: "personnes accompagnées", act: "actions", hor: "heures d'accompagnement", ins: "insertions", on: "En cours", off: "Terminé", from: "Depuis", to: "jusqu'au", lt5: "moins de 5" },
    ar: { eb: "مباشر", h: "مشاريعنا بالأرقام", p: "بيانات تُحدَّث تلقائياً من الشبكة الداخلية. أرقام إجمالية فقط، دون أي بيانات شخصية.", per: "شخص تمت مرافقته", act: "إجراء", hor: "ساعة مرافقة", ins: "إدماج", on: "جارٍ", off: "منتهٍ", from: "من", to: "إلى", lt5: "أقل من 5" }
  }[lang] || null;
  if (!T) T = { eb: "", h: "", p: "", per: "", act: "", hor: "", ins: "", on: "", off: "", from: "", to: "", lt5: "<5" };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function num(v) { if (v === "<5") return { t: T.lt5, small: true }; var n = Number(v); return n > 0 ? { t: n.toLocaleString(loc) } : null; }
  function fecha(d) { if (!d) return ""; var x = new Date(String(d).slice(0, 10) + "T12:00:00"); return isNaN(x) ? "" : x.toLocaleDateString(loc, { month: "long", year: "numeric" }); }

  var css = ".pw{margin:8px 0 34px}.pw__eb{display:inline-flex;align-items:center;gap:8px;font:700 12px/1 var(--sans,system-ui);letter-spacing:.12em;text-transform:uppercase;color:var(--ink,#1E3F66)}" +
    ".pw__eb i{width:9px;height:9px;border-radius:50%;background:#2EAD5B;box-shadow:0 0 0 0 rgba(46,173,91,.5);animation:pwp 2s infinite}@keyframes pwp{70%{box-shadow:0 0 0 9px rgba(46,173,91,0)}100%{box-shadow:0 0 0 0 rgba(46,173,91,0)}}" +
    "@media(prefers-reduced-motion:reduce){.pw__eb i{animation:none}}" +
    ".pw h2{margin:8px 0 6px}.pw>p{margin:0 0 18px;color:var(--muted,#55524A)}" +
    ".pw__g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}" +
    ".pw__c{background:var(--white,#fff);border:1px solid var(--line,#E6E0CF);border-radius:var(--r-md,20px);overflow:hidden;display:flex;flex-direction:column}" +
    ".pw__c img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:var(--paper,#FAF8F2)}" +
    ".pw__b{padding:18px 18px 16px;display:flex;flex-direction:column;gap:8px;flex:1}" +
    ".pw__st{align-self:flex-start;font:700 12px/1 var(--sans,system-ui);padding:6px 10px;border-radius:99px;background:#E3F4E8;color:#1C6B3A}.pw__st.off{background:var(--paper,#FAF8F2);color:var(--muted,#55524A);border:1px solid var(--line,#E6E0CF)}" +
    ".pw__c h3{margin:0;font-size:20px;line-height:1.25;color:var(--ink,#1E3F66)}.pw__d{font-size:13px;color:var(--muted,#55524A)}.pw__t{margin:0;font-size:15px;line-height:1.5}" +
    ".pw__n{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;margin-top:auto;padding-top:10px;border-top:1px solid var(--line,#E6E0CF)}" +
    ".pw__n div{background:var(--tint,#FDF0C2);border-radius:12px;padding:10px}.pw__n b{display:block;font:700 22px/1.1 var(--serif,Georgia);color:var(--ink,#1E3F66)}.pw__n b.s{font-size:15px}.pw__n span{font-size:12.5px;color:var(--body,#36332C)}";

  fetch(U + "/rest/v1/rpc/web_proyectos", { method: "POST", headers: { apikey: K, "Content-Type": "application/json" }, body: JSON.stringify({ p_entidad: ent }) })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
      var cards = list.map(function (p) {
        var m = [[p.personas, T.per], [p.actuaciones, T.act], [p.horas, T.hor], [p.inserciones, T.ins]]
          .map(function (x) { var v = num(x[0]); return v ? '<div><b' + (v.small ? ' class="s"' : "") + ">" + esc(v.t) + "</b><span>" + esc(x[1]) + "</span></div>" : ""; }).join("");
        var d = p.fecha_inicio ? T.from + " " + fecha(p.fecha_inicio) + (p.fecha_final ? " " + T.to + " " + fecha(p.fecha_final) : "") : "";
        var img = /^https:\/\//i.test(p.imagen || "") ? '<img src="' + esc(p.imagen) + '" alt="" loading="lazy">' : "";
        return '<article class="pw__c">' + img + '<div class="pw__b"><span class="pw__st' + (p.activo ? "" : " off") + '">' + (p.activo ? T.on : T.off) + "</span>" +
          "<h3>" + esc(p.nombre) + "</h3>" + (d ? '<div class="pw__d">' + esc(d) + "</div>" : "") +
          (p.texto ? '<p class="pw__t">' + esc(p.texto) + "</p>" : "") + (m ? '<div class="pw__n">' + m + "</div>" : "") + "</div></article>";
      }).join("");
      box.className = (box.className + " pw").trim();
      box.innerHTML = '<span class="pw__eb"><i aria-hidden="true"></i>' + esc(T.eb) + "</span><h2>" + esc(T.h) + "</h2><p>" + esc(T.p) + '</p><div class="pw__g">' + cards + "</div>";
      box.hidden = false;
      var sec = box.closest("[data-pw-sec]"); if (sec) sec.hidden = false;
    })
    .catch(function () { /* sense dades: no es mostra res */ });
})();
