/** Runs before the first paint, so the page never flashes the default theme. */
export const THEME_SCRIPT = `try{const p=JSON.parse(localStorage.getItem("hyle-preferences")||"{}");for(const k of ["accent","gray","radius"])if(p[k])document.documentElement.setAttribute("data-"+k,p[k])}catch{}`;
