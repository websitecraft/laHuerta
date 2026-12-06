import { useEffect } from "react";

// Pone el estilo de un menú en toda la página: <body class="menu-page theme-noche">.
// Los colores están en styles/themes.css.
export function useBodyTheme(themeId) {
  useEffect(() => {
    const classes = ["menu-page", `theme-${themeId}`];
    document.body.classList.add(...classes);
    return () => document.body.classList.remove(...classes);
  }, [themeId]);
}
