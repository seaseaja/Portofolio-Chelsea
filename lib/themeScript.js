// Runs in <head> before the page paints, so a saved light theme shows without a flash.
// Kept out of lib/theme.js because that file is a client module.
export const themeScript = "try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.dataset.theme='light'}catch(e){}";
