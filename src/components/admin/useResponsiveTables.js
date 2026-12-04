// src/components/admin/useResponsiveTables.js
// Sul telefono le tabelle dell'admin erano troppo larghe (si vedevano solo
// nome ed email). Questo hook mette su ogni cella l'etichetta della sua
// colonna (data-label): il CSS in index.css, sotto i 760px, trasforma ogni
// riga in una scheda "Etichetta: valore". Su computer non cambia nulla.
import { useEffect } from "react";

function label(root) {
  root.querySelectorAll("table").forEach((table) => {
    const heads = [...table.querySelectorAll("thead th")].map((th) => th.textContent.trim());
    if (!heads.length) return;
    table.classList.add("vg-rtable");
    table.querySelectorAll("tbody tr").forEach((tr) => {
      [...tr.children].forEach((td, i) => {
        if (heads[i] != null && td.getAttribute("data-label") !== heads[i]) td.setAttribute("data-label", heads[i]);
      });
    });
  });
}

export default function useResponsiveTables(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    label(root);
    const obs = new MutationObserver(() => label(root));
    obs.observe(root, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [ref]);
}
