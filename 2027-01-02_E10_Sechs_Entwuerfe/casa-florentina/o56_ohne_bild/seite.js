(() => {
  const zeiten = {
    0: [["10:00", "18:00"]],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [["09:00", "19:00"]],
    6: [["10:00", "19:00"]]
  };
  const namen = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const minuten = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const suche = new URLSearchParams(location.search);

  const jetzt = () => {
    const teile = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date()).map((t) => [t.type, t.value])
    );
    let tag = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(teile.weekday);
    let zeit = `${teile.hour}:${teile.minute}`;
    const simTag = suche.get("simTag");
    const simZeit = suche.get("simZeit");
    if (/^[0-6]$/.test(simTag || "")) tag = Number(simTag);
    if (/^([01]\d|2[0-3]):[0-5]\d$/.test(simZeit || "")) zeit = simZeit;
    return { tag, minute: minuten(zeit) };
  };

  const naechste = (tag, minute) => {
    for (let i = 0; i <= 7; i += 1) {
      const t = (tag + i) % 7;
      const treffer = zeiten[t].find(([von]) => i > 0 || minuten(von) > minute);
      if (treffer) {
        const wann = i === 0 ? "heute" : i === 1 ? "morgen" : namen[t];
        return `öffnet ${wann} um ${treffer[0]} Uhr`;
      }
    }
    return "";
  };

  const zeigen = () => {
    const { tag, minute } = jetzt();
    const offen = zeiten[tag].find(([von, bis]) => minute >= minuten(von) && minute < minuten(bis));
    const text = offen
      ? `Jetzt geöffnet · bis ${offen[1]} Uhr`
      : `${zeiten[tag].length ? "Geschlossen" : "Heute Ruhetag"} · ${naechste(tag, minute)}`;
    const status = document.getElementById("status");
    if (status.textContent !== text) status.textContent = text;

    document.querySelectorAll(".woche li").forEach((li) => {
      const heute = Number(li.dataset.tag) === tag;
      li.classList.toggle("heute", heute);
      if (heute) li.setAttribute("aria-current", "date");
      else li.removeAttribute("aria-current");
      li.querySelector(".vergangen")?.remove();
      if (heute && offen) {
        const [von, bis] = offen.map(minuten);
        const flaeche = document.createElement("span");
        flaeche.className = "vergangen";
        flaeche.setAttribute("aria-hidden", "true");
        flaeche.style.height = `${((minute - von) / (bis - von)) * 100}%`;
        li.querySelector(".feld").prepend(flaeche);
      }
    });
  };

  const punkt = (radius, grad) => {
    const w = (grad * Math.PI) / 180;
    return `${(100 - radius * Math.cos(w)).toFixed(2)} ${(100 - radius * Math.sin(w)).toFixed(2)}`;
  };
  const steine = 13;
  let weg = "";
  for (let i = 0; i < steine; i += 2) {
    const a = (i * 180) / steine;
    const b = ((i + 1) * 180) / steine;
    weg += `M${punkt(100, a)}A100 100 0 0 1 ${punkt(100, b)}L${punkt(84, b)}A84 84 0 0 0 ${punkt(84, a)}Z`;
  }
  document.querySelectorAll(".bogen").forEach((svg) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", weg);
    svg.append(p);
  });

  zeigen();
  setInterval(zeigen, 30000);
})();
