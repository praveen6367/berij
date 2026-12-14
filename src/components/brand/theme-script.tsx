import { THEME_KEY } from "@/lib/theme-key";
import { ANNOUNCEMENT, ANN_KEY } from "@/content/site";

/**
 * Applies the saved theme before first paint so dark-mode visitors never see a
 * light flash. Light is the default; nothing is read from the OS unless the
 * visitor has never chosen and their system is set to dark.
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(!t&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t==='dark')document.documentElement.dataset.theme='dark';if(localStorage.getItem(${JSON.stringify(ANN_KEY)})===${JSON.stringify(ANNOUNCEMENT.id)})document.documentElement.classList.add('ann-off');}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
