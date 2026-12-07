


export  function renderDashboard(plants) {
  const section  = document.getElementById("nav-dashboard");
  const refsEl   = document.getElementById("kpi-references");
  const unitsEl  = document.getElementById("kpi-units");
  const valueEl  = document.getElementById("kpi-value");
  const listEl   = document.getElementById("critical-list");
  const emptyEl  = document.getElementById("critical-empty");

  if (!section || !refsEl || !unitsEl || !valueEl || !listEl) return;




  const kpis = plants.reduce((acc, p) => {
    const qty   = Number(p.quantity) || 0;
    const price = Number(p.price) || 0;
    acc.refs  += 1;
    acc.units += qty;
    acc.value += price * qty;
    return acc;
  }, { refs: 0, units: 0, value: 0 });

  const critical = plants.filter(p => (Number(p.quantity) || 0) <= 5);

  refsEl.textContent  = `${kpis.refs} références`;
  unitsEl.textContent = `${kpis.units} unités`;
  valueEl.textContent = `${kpis.value} DH`;

  listEl.textContent = "";

  if (plants.length === 0) {
    const msg = document.createElement("p");
    msg.className = "py-6 text-center text-sm text-slate-400";
    msg.textContent = "Aucune plante dans l'inventaire.";
    listEl.append(msg);
    emptyEl?.classList.add("hidden");
    return;
  }

  if (critical.length === 0) {
    emptyEl?.classList.remove("hidden");
    return;   
  }
  emptyEl?.classList.add("hidden");

  for (const p of critical) {
    const row = document.createElement("div");
    row.className = "py-3.5 flex items-center justify-between gap-3";

    const box = document.createElement("div");

    const name = document.createElement("p");
    name.className = "text-sm font-semibold text-slate-900";
    name.textContent = p.name || "Sans nom";

    const qty = document.createElement("p");
    qty.className = "text-xs font-medium text-rose-500 mt-0.5";
    qty.textContent = `${Number(p.quantity) || 0} unités restantes`;

    box.append(name, qty);
    row.append(box);
    listEl.append(row);
  }
}