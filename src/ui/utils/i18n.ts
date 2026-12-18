import de from '../locales/de.json';
import en from '../locales/en.json';
import es from '../locales/es.json';
import fr from '../locales/fr.json';
import pt from '../locales/pt.json';
import ru from '../locales/ru.json';
import zh from '../locales/zh.json';

type TranslationTable = Record<string, string>;

const translations: Record<string, TranslationTable> = { de, en, es, fr, pt, ru, zh };

function getLocale(): string {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const locale = language?.toLowerCase().split('-')[0];
    if (locale && translations[locale]) {
      return locale;
    }
  }
  return 'en';
}

const locale = getLocale();

export function translate(key: string, values: Record<string, string | number | null | undefined> = {}): string {
  const message = translations[locale][key] || en[key] || key;
  return message.replace(/\{(\w+)\}/g, (placeholder, name) => (
    Object.prototype.hasOwnProperty.call(values, name)
      ? values[name] == null ? '' : String(values[name])
      : placeholder
  ));
}
