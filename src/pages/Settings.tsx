import { useEffect, useState } from "react";
import {
  DEFAULT_ORDER,
  DENSITY_KEY,
  LS_KEY,
  sanitizeOrder,
  type Density,
} from "../features/overviewConfig";

export default function Settings() {
  const [density, setDensity] = useState<Density>(() => {
    const saved = localStorage.getItem(DENSITY_KEY) as Density | null;
    return saved ?? "cozy";
  });

  const [importText, setImportText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  // keep UI in sync if another tab changes density (or we dispatch custom event)
  useEffect(() => {
    const onRefresh = () => {
      setDensity((localStorage.getItem(DENSITY_KEY) as Density) ?? "cozy");
    };
    window.addEventListener("overview:config-changed", onRefresh);
    window.addEventListener("storage", onRefresh);
    return () => {
      window.removeEventListener("overview:config-changed", onRefresh);
      window.removeEventListener("storage", onRefresh);
    };
  }, []);

  function dispatchRefresh() {
    window.dispatchEvent(new Event("overview:config-changed"));
  }

  async function handleExport() {
    const raw = localStorage.getItem(LS_KEY);
    const data = raw ? JSON.parse(raw) : DEFAULT_ORDER;
    const pretty = JSON.stringify(data, null, 2);
    try {
      await navigator.clipboard.writeText(pretty);
      setMsg("Layout copied to clipboard.");
    } catch {
      setMsg("Could not copy automatically. You can copy it from the textbox.");
      setImportText(pretty);
    }
  }

  function handleImport() {
    try {
      const parsed = JSON.parse(importText);
      const cleaned = sanitizeOrder(parsed);
      localStorage.setItem(LS_KEY, JSON.stringify(cleaned));
      dispatchRefresh();
      setMsg("Layout imported.");
    } catch {
      setMsg("Invalid JSON. Paste an array of card ids.");
    }
  }

  function handleReset() {
    localStorage.setItem(LS_KEY, JSON.stringify(DEFAULT_ORDER));
    dispatchRefresh();
    setMsg("Layout reset to default.");
  }

  function setDensityValue(val: Density) {
    localStorage.setItem(DENSITY_KEY, val);
    setDensity(val);
    dispatchRefresh();
    setMsg(`Density set to ${val}.`);
  }

  function clearAll() {
    localStorage.removeItem(LS_KEY);
    localStorage.removeItem(DENSITY_KEY);
    // Leave darkMode/auth intact; add here if you want to nuke everything:
    // localStorage.clear();
    dispatchRefresh();
    setMsg("Overview settings cleared.");
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold">Settings</h1>

      {/* Dashboard density */}
      <section className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5">
        <h2 className="text-lg font-semibold mb-3">Dashboard density</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Control card size and how many cards fit per row.
        </p>
        <div className="flex flex-wrap gap-3">
          {(["compact", "cozy", "comfortable"] as Density[]).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setDensityValue(opt)}
              className={[
                "px-3 py-1.5 rounded-lg border transition-colors",
                density === opt
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700",
              ].join(" ")}
            >
              {opt[0].toUpperCase() + opt.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Layout management */}
      <section className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5">
        <h2 className="text-lg font-semibold mb-3">Overview layout</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Reset to default
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Export to clipboard
          </button>
        </div>

        <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
          Import layout JSON
        </label>
        <textarea
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder='e.g. ["activeUsers","monthlyRevenue", ...]'
          rows={4}
          className="w-full rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 p-3 text-sm"
        />
        <div className="mt-3">
          <button
            type="button"
            onClick={handleImport}
            className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Import
          </button>
        </div>
      </section>

      {/* Danger zone */}
      <section className="rounded-2xl border border-red-200 dark:border-red-900 bg-white dark:bg-gray-800 p-5">
        <h2 className="text-lg font-semibold mb-3 text-red-600 dark:text-red-400">
          Danger zone
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Clear Overview settings (layout & density) from this browser.
        </p>
        <button
          type="button"
          onClick={clearAll}
          className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-950/40"
        >
          Clear Overview data
        </button>
      </section>

      {msg && (
        <div className="text-sm text-blue-700 dark:text-blue-300">{msg}</div>
      )}
    </div>
  );
}
