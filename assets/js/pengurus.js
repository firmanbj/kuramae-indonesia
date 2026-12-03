/* Halaman Pengurus: kartu pengurus, dewan pembina, tim kerja, pendiri */
(function () {
  "use strict";
  var KI = window.KI;
  var byAlumni = {};
  (KI.alumni || []).forEach(function (a) { byAlumni[a.id] = a; });

  function person(p, opts) {
    opts = opts || {};
    var al = p.alumni && byAlumni[p.alumni];
    var face = { name: p.name, inst: p.inst, photo: p.photo || (al && al.photo) || "" };
    var role = p.role ? KI.t("role." + p.role) : KI.t(opts.defaultRole || "role.trustee");
    var name = KI.esc(p.name);
    if (al) name = '<a href="alumni.html#' + KI.esc(al.id) + '" title="' + KI.esc(KI.t("role.alumniProfile")) + '">' + name + "</a>";
    var badge = p.inst ? '<span class="badge badge--' + KI.esc(p.inst) + '" style="margin-top:10px">' + KI.esc(KI.t("cl." + p.inst)) + "</span>" : "";
    return '<article class="person' + (opts.lead ? " person--lead" : "") + '">' + KI.avatar(face) +
      '<div class="person__role">' + KI.esc(role) + "</div>" +
      '<h3 class="person__name">' + name + "</h3>" +
      '<div class="person__org">' + KI.esc(p.org || "") + "</div>" + badge +
      (p.note ? '<p class="small muted" style="margin:10px 0 0">' + KI.esc(KI.L(p.note)) + "</p>" : "") +
      "</article>";
  }

  function render() {
    var boards = KI.boards || [];
    var cur = boards.filter(function (b) { return b.current; })[0];
    var prev = boards.filter(function (b) { return !b.current; })[0];
    if (cur) {
      KI.$("#board-exec").innerHTML = cur.executive.map(function (p, i) { return person(p, { lead: i === 0 }); }).join("");
      KI.$("#board-source").textContent = KI.t("common.source") + ": " + KI.L(cur.source);
      var tr = cur.trustees || {};
      KI.$("#board-trustees").innerHTML = (tr.chair ? person(tr.chair, { lead: true }) : "") +
        (tr.members || []).map(function (p) { return person(p, { defaultRole: "role.trustee" }); }).join("");
    }
    if (prev) {
      var t = prev.trustees || {};
      KI.$("#board-prev").innerHTML = prev.executive.map(function (p, i) { return person(p, { lead: i === 0 }); }).join("") +
        (t.chair ? person(t.chair) : "");
    }
    KI.$("#taskforces").innerHTML = (KI.taskforces2024 || []).map(function (tf) {
      return '<div class="card"><div class="card__body"><h4 class="card__title">' + KI.esc(KI.L(tf.team)) + '</h4><ul class="small" style="margin:0;padding-left:1.1em">' +
        tf.members.map(function (m) { return "<li>" + KI.esc(m) + "</li>"; }).join("") + "</ul></div></div>";
    }).join("");
    KI.$("#founders").innerHTML = (KI.founders || []).map(function (f) {
      return "<li><strong>" + KI.esc(f[0]) + '</strong><span class="org">' + KI.esc(f[1]) + "</span></li>";
    }).join("");
  }
  document.addEventListener("ki:lang", render);
  render();
})();
