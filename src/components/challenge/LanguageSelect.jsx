import { languages } from "../../data/languages";

export default function LanguageSelect({
  id = "learning-language",
  value,
  onChange,
  disabled = false,
}) {
  return (
    <select
      id={id}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      className="mt-2 w-full rounded-2xl border border-line bg-[#FCFCF8] px-4 py-3.5 text-sm font-bold outline-none focus:border-forest disabled:opacity-60"
    >
      {languages.map((language) => (
        <option key={language.code} value={language.code}>
          {language.name} — {language.native}
        </option>
      ))}
    </select>
  );
}
