import { useEffect } from "react";

import { pageTitle } from "../utils/pageTitle.js";

// Cambia el título de la pestaña mientras la página está abierta.
// Sin título (ej. platillo que no existe) no hace nada.
export function usePageTitle(title) {
  useEffect(() => {
    if (!title) return;
    document.title = pageTitle(title);
    return () => {
      document.title = pageTitle();
    };
  }, [title]);
}
