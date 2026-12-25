import Script from "next/script";

/** Runs before paint to reduce theme flash (replaces next-themes inline script). */
const themeInit = `;(function(){var k=${JSON.stringify("theme")};try{var d=document.documentElement;var t=localStorage.getItem(k)||"system";var r=t==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;d.classList.remove("light","dark");d.classList.add(r);}catch(e){}})();`;

export function ThemeInit() {
  return (
    <Script id="theme-init" strategy="beforeInteractive">
      {themeInit}
    </Script>
  );
}