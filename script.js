// =========================================================================
// Konfigurasi Terpusat URL Unduhan APK & Repository GitHub
// =========================================================================
// Gunakan relative path "./downloads/JejakListrik-v1.0.apk" jika file APK
// disimpan di dalam repo GitHub Pages, atau ganti dengan URL GitHub Releases.
const APK_DOWNLOAD_URL = "./downloads/JejakListrik-v1.0.apk";
const APK_FILE_NAME = "JejakListrik-v1.0.apk";
const GITHUB_REPO_URL = "https://github.com/ah-badrr/jejakListrikWeb";
const THEME_STORAGE_KEY = "jejakListrikTheme";

// =========================================================================
// Konstanta Skenario Uji Kos 1.300 VA (Sesuai EnergyCalculator.kt)
// =========================================================================
const TARIFF_PER_KWH = 1444.7;
const EMISSION_FACTOR = 0.87;
const DAYS_PER_MONTH = 30;

const FAN_WATT = 45;
const FAN_INITIAL_HOURS = 8;
const OTHER_DEVICES_KWH = 8.1 + 1.35 + 1.2; // Laptop + Tablet + HP = 10,65 kWh

function formatNumberID(value, maxDecimals = 2) {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals
  }).format(value);
}

function formatRupiah(value) {
  return "Rp " + new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function initDownloadAndLinks() {
  const downloadButtons = document.querySelectorAll(".js-apk-download");
  const statusEl = document.getElementById("downloadStatus");

  downloadButtons.forEach((btn) => {
    btn.setAttribute("href", APK_DOWNLOAD_URL);
    btn.setAttribute("download", APK_FILE_NAME);
    btn.addEventListener("click", () => {
      if (statusEl) {
        statusEl.textContent = `Mengunduh ${APK_FILE_NAME}... Pastikan file APK tersedia di ${APK_DOWNLOAD_URL}.`;
      }
    });
  });

  const repoLink = document.getElementById("githubRepoLink");
  if (repoLink) {
    repoLink.setAttribute("href", GITHUB_REPO_URL);
  }
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.warn("Preferensi tema tidak dapat dibaca dari penyimpanan lokal.", error);
  }

  function setTheme(isDark) {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(isDark));
    const label = isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Preferensi tema tidak dapat disimpan di penyimpanan lokal.", error);
    }
  }

  setTheme(savedTheme === "dark");
  toggle.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme !== "dark");
  });
}

function initSimulator() {
  const slider = document.getElementById("fanReductionSlider");
  const reduceLabel = document.getElementById("reduceLabel");
  const savedKwhEl = document.getElementById("savedKwh");
  const savedCostEl = document.getElementById("savedCost");
  const savedCo2El = document.getElementById("savedCo2");
  const newFanHoursEl = document.getElementById("newFanHours");
  const newTotalSummaryEl = document.getElementById("newTotalSummary");
  const fanSpecTextEl = document.getElementById("fanSpecText");
  const fanKwhTextEl = document.getElementById("fanKwhText");
  const presetButtons = document.querySelectorAll(".chip-btn");

  if (!slider) return;

  function updateSimulation(rawReduction) {
    const reduction = Math.max(0, Math.min(FAN_INITIAL_HOURS, Number(rawReduction)));
    const newHours = Math.max(0, FAN_INITIAL_HOURS - reduction);

    const savedKwh = (FAN_WATT * reduction / 1000) * DAYS_PER_MONTH;
    const savedCost = savedKwh * TARIFF_PER_KWH;
    const savedCo2 = savedKwh * EMISSION_FACTOR;

    const newFanKwh = (FAN_WATT * newHours / 1000) * DAYS_PER_MONTH;
    const newTotalKwh = OTHER_DEVICES_KWH + newFanKwh;
    const newTotalCost = newTotalKwh * TARIFF_PER_KWH;
    const newTotalCo2 = newTotalKwh * EMISSION_FACTOR;

    reduceLabel.textContent = `Kurangi ${formatNumberID(reduction)} jam/hari`;
    savedKwhEl.textContent = `${formatNumberID(savedKwh)} kWh`;
    savedCostEl.textContent = formatRupiah(savedCost);
    savedCo2El.innerHTML = `${formatNumberID(savedCo2)} kg CO<sub>2</sub>`;

    newFanHoursEl.textContent =
      newHours === 0
        ? "0 jam/hari (nonaktif)"
        : `${formatNumberID(newHours)} jam/hari`;

    newTotalSummaryEl.innerHTML = `${formatNumberID(newTotalKwh)} kWh • ${formatRupiah(newTotalCost)} • ${formatNumberID(newTotalCo2)} kg CO<sub>2</sub>`;

    fanSpecTextEl.textContent = `45 W • ${formatNumberID(newHours)} jam/hari`;
    fanKwhTextEl.textContent = `${formatNumberID(newFanKwh)} kWh`;

    presetButtons.forEach((btn) => {
      const btnHours = Number(btn.getAttribute("data-hours"));
      btn.classList.toggle("active", btnHours === reduction);
    });
  }

  slider.addEventListener("input", (e) => {
    updateSimulation(e.target.value);
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const hours = Number(btn.getAttribute("data-hours"));
      slider.value = String(hours);
      updateSimulation(hours);
    });
  });

  updateSimulation(slider.value);
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initDownloadAndLinks();
  initMobileNav();
  initSimulator();
});