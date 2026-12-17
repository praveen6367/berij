import { THEME_KEY } from "@/lib/theme-key";
import { ANNOUNCEMENT, ANN_KEY } from "@/content/site";

/**
 * Applies the saved theme before first paint so dark-mode visitors never see a
 * flash of the wrong theme. Dark is the default; light only if the visitor chose it.
 */
export function ThemeScript() {
  const code = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t!=='light')document.documentElement.dataset.theme='dark';if(localStorage.getItem(${JSON.stringify(ANN_KEY)})===${JSON.stringify(ANNOUNCEMENT.id)})document.documentElement.classList.add('ann-off');}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
