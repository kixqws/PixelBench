const AMAZON_TAG = "pixelbench-21";

function createAmazonLink(productQuery) {
    const encoded = encodeURIComponent(productQuery);
    const parts = ["https:", "", "www.amazon.fr", "s?k=" + encoded + "&tag=" + AMAZON_TAG];
    return parts.join("/");
}

const HARDWARE_DB = {
    gpu: {
        label: "Carte Graphique",
        metrics: [
            { key: "score1080", label: "Perf. Gaming 1080p", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "score1440", label: "Perf. Gaming 1440p", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "score4k", label: "Perf. Gaming 4K", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "rtScore", label: "Score Ray Tracing", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "vram", label: "Mémoire Vidéo (VRAM)", unit: "Go", higherBetter: true },
            { key: "memType", label: "Type & Bus Mémoire", unit: "" },
            { key: "boostClock", label: "Fréquence Boost", unit: "MHz", higherBetter: true },
            { key: "tdp", label: "Consommation (TDP)", unit: "W", higherBetter: false },
            { key: "upscaling", label: "Upscaling / Frame Gen", unit: "" },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "rtx5090", name: "NVIDIA GeForce RTX 5090", brand: "NVIDIA", query: "RTX 5090", score1080: 100, score1440: 100, score4k: 100, rtScore: 100, vram: 32, memType: "GDDR7 512-bit", boostClock: 2410, tdp: 575, upscaling: "DLSS 4 + Multi Frame Gen", price: 2350 },
            { id: "rtx5080", name: "NVIDIA GeForce RTX 5080", brand: "NVIDIA", query: "RTX 5080", score1080: 88, score1440: 85, score4k: 80, rtScore: 84, vram: 16, memType: "GDDR7 256-bit", boostClock: 2620, tdp: 360, upscaling: "DLSS 4 + Multi Frame Gen", price: 1250 },
            { id: "rtx4080s", name: "NVIDIA GeForce RTX 4080 Super", brand: "NVIDIA", query: "RTX 4080 Super", score1080: 82, score1440: 78, score4k: 72, rtScore: 76, vram: 16, memType: "GDDR6X 256-bit", boostClock: 2550, tdp: 320, upscaling: "DLSS 3.5 + Frame Gen", price: 1050 },
            { id: "rx9070xt", name: "AMD Radeon RX 9070 XT", brand: "AMD", query: "Radeon RX 9070 XT", score1080: 79, score1440: 75, score4k: 66, rtScore: 64, vram: 16, memType: "GDDR6 256-bit", boostClock: 2970, tdp: 304, upscaling: "FSR 4 + Frame Gen", price: 690 },
            { id: "rtx5070ti", name: "NVIDIA GeForce RTX 5070 Ti", brand: "NVIDIA", query: "RTX 5070 Ti", score1080: 80, score1440: 76, score4k: 68, rtScore: 74, vram: 16, memType: "GDDR7 256-bit", boostClock: 2450, tdp: 300, upscaling: "DLSS 4 + Multi Frame Gen", price: 880 },
            { id: "rtx4070s", name: "NVIDIA GeForce RTX 4070 Super", brand: "NVIDIA", query: "RTX 4070 Super", score1080: 70, score1440: 64, score4k: 52, rtScore: 62, vram: 12, memType: "GDDR6X 192-bit", boostClock: 2475, tdp: 220, upscaling: "DLSS 3.5 + Frame Gen", price: 630 },
            { id: "rx7800xt", name: "AMD Radeon RX 7800 XT", brand: "AMD", query: "Radeon RX 7800 XT", score1080: 67, score1440: 60, score4k: 48, rtScore: 44, vram: 16, memType: "GDDR6 256-bit", boostClock: 2430, tdp: 263, upscaling: "FSR 3.1 + Frame Gen", price: 510 },
            { id: "rx7600xt", name: "AMD Radeon RX 7600 XT", brand: "AMD", query: "Radeon RX 7600 XT", score1080: 48, score1440: 38, score4k: 25, rtScore: 28, vram: 16, memType: "GDDR6 128-bit", boostClock: 2755, tdp: 190, upscaling: "FSR 3.1 + Frame Gen", price: 340 },
            { id: "rtx4060", name: "NVIDIA GeForce RTX 4060", brand: "NVIDIA", query: "RTX 4060", score1080: 46, score1440: 35, score4k: 22, rtScore: 34, vram: 8, memType: "GDDR6 128-bit", boostClock: 2460, tdp: 115, upscaling: "DLSS 3.5 + Frame Gen", price: 310 }
        ]
    },
    cpu: {
        label: "Processeur",
        metrics: [
            { key: "gamingScore", label: "Score Gaming", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "appScore", label: "Score Applicatif / Rendu", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "cores", label: "Cœurs / Threads", unit: "" },
            { key: "boostClock", label: "Fréquence Boost Max", unit: "GHz", higherBetter: true },
            { key: "cacheL3", label: "Cache L3", unit: "Mo", higherBetter: true },
            { key: "socket", label: "Socket Carte Mère", unit: "" },
            { key: "tdp", label: "Enveloppe Thermique (TDP)", unit: "W", higherBetter: false },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "r7-9800x3d", name: "AMD Ryzen 7 9800X3D", brand: "AMD", query: "AMD Ryzen 7 9800X3D", gamingScore: 100, appScore: 76, cores: "8 Cœurs / 16 Threads", boostClock: 5.2, cacheL3: 96, socket: "AM5", tdp: 120, price: 530 },
            { id: "r7-7800x3d", name: "AMD Ryzen 7 7800X3D", brand: "AMD", query: "AMD Ryzen 7 7800X3D", gamingScore: 92, appScore: 68, cores: "8 Cœurs / 16 Threads", boostClock: 5.0, cacheL3: 96, socket: "AM5", tdp: 120, price: 420 },
            { id: "r9-9950x", name: "AMD Ryzen 9 9950X", brand: "AMD", query: "AMD Ryzen 9 9950X", gamingScore: 87, appScore: 100, cores: "16 Cœurs / 32 Threads", boostClock: 5.7, cacheL3: 64, socket: "AM5", tdp: 170, price: 660 },
            { id: "u9-285k", name: "Intel Core Ultra 9 285K", brand: "Intel", query: "Intel Core Ultra 9 285K", gamingScore: 84, appScore: 98, cores: "24 Cœurs (8P+16E)", boostClock: 5.7, cacheL3: 36, socket: "LGA 1851", tdp: 125, price: 640 },
            { id: "i7-14700k", name: "Intel Core i7-14700K", brand: "Intel", query: "Intel Core i7 14700K", gamingScore: 85, appScore: 88, cores: "20 Cœurs / 28 Threads", boostClock: 5.6, cacheL3: 33, socket: "LGA 1700", tdp: 125, price: 390 },
            { id: "r5-9600x", name: "AMD Ryzen 5 9600X", brand: "AMD", query: "AMD Ryzen 5 9600X", gamingScore: 81, appScore: 60, cores: "6 Cœurs / 12 Threads", boostClock: 5.4, cacheL3: 32, socket: "AM5", tdp: 65, price: 260 },
            { id: "r5-7600", name: "AMD Ryzen 5 7600", brand: "AMD", query: "AMD Ryzen 5 7600", gamingScore: 76, appScore: 55, cores: "6 Cœurs / 12 Threads", boostClock: 5.1, cacheL3: 32, socket: "AM5", tdp: 65, price: 200 },
            { id: "i5-14600k", name: "Intel Core i5-14600K", brand: "Intel", query: "Intel Core i5 14600K", gamingScore: 80, appScore: 72, cores: "14 Cœurs / 20 Threads", boostClock: 5.3, cacheL3: 24, socket: "LGA 1700", tdp: 125, price: 270 }
        ]
    },
    ram: {
        label: "Mémoire RAM",
        metrics: [
            { key: "perfScore", label: "Indice Vélocité Gaming", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "capacity", label: "Capacité Totale", unit: "Go", higherBetter: true },
            { key: "type", label: "Génération", unit: "" },
            { key: "speed", label: "Fréquence", unit: "MT/s", higherBetter: true },
            { key: "cas", label: "Latence CAS (CL)", unit: "CL", higherBetter: false },
            { key: "profile", label: "Profils Overclocking", unit: "" },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "ddr5-6000-cl30", name: "Corsair Vengeance 32 Go DDR5 6000 CL30", brand: "Corsair", query: "Corsair Vengeance 32Go DDR5 6000 CL30", perfScore: 95, capacity: 32, type: "DDR5 (2x16 Go)", speed: 6000, cas: 30, profile: "AMD EXPO & Intel XMP", price: 115 },
            { id: "gskill-6400-cl32", name: "G.Skill Trident Z5 32 Go DDR5 6400 CL32", brand: "G.Skill", query: "G.Skill Trident Z5 32Go DDR5 6400", perfScore: 97, capacity: 32, type: "DDR5 (2x16 Go)", speed: 6400, cas: 32, profile: "Intel XMP 3.0", price: 130 },
            { id: "ddr5-64gb-6000", name: "Corsair Vengeance 64 Go DDR5 6000 CL30", brand: "Corsair", query: "Corsair Vengeance 64Go DDR5 6000 CL30", perfScore: 98, capacity: 64, type: "DDR5 (2x32 Go)", speed: 6000, cas: 30, profile: "AMD EXPO & Intel XMP", price: 220 },
            { id: "ddr5-5200-cl40", name: "Crucial Pro 32 Go DDR5 5600 CL46", brand: "Crucial", query: "Crucial Pro 32Go DDR5 5600", perfScore: 76, capacity: 32, type: "DDR5 (2x16 Go)", speed: 5600, cas: 46, profile: "Plug & Play / XMP / EXPO", price: 95 },
            { id: "ddr4-3200-cl16", name: "Corsair Vengeance LPX 32 Go DDR4 3200 CL16", brand: "Corsair", query: "Corsair Vengeance LPX 32Go DDR4 3200", perfScore: 68, capacity: 32, type: "DDR4 (2x16 Go)", speed: 3200, cas: 16, profile: "Intel XMP 2.0", price: 70 }
        ]
    },
    ssd: {
        label: "Stockage SSD NVMe",
        metrics: [
            { key: "speedScore", label: "Indice Rapidité Globale", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "capacity", label: "Capacité", unit: "To", higherBetter: true },
            { key: "pcie", label: "Interface PCIe", unit: "" },
            { key: "read", label: "Lecture Séquentielle", unit: "Mo/s", higherBetter: true },
            { key: "write", label: "Écriture Séquentielle", unit: "Mo/s", higherBetter: true },
            { key: "dram", label: "Cache DRAM dédié", unit: "" },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "crucial-t705", name: "Crucial T705 2 To PCIe Gen5", brand: "Crucial", query: "Crucial T705 2To", speedScore: 100, capacity: 2, pcie: "PCIe 5.0 x4", read: 14500, write: 12700, dram: "Oui (LPDDR4)", price: 290 },
            { id: "samsung-990pro", name: "Samsung 990 Pro 2 To", brand: "Samsung", query: "Samsung 990 Pro 2To", speedScore: 88, capacity: 2, pcie: "PCIe 4.0 x4", read: 7450, write: 6900, dram: "Oui (2 Go LPDDR4)", price: 165 },
            { id: "wd-sn850x", name: "WD Black SN850X 2 To", brand: "Western Digital", query: "WD Black SN850X 2To", speedScore: 86, capacity: 2, pcie: "PCIe 4.0 x4", read: 7300, write: 6600, dram: "Oui (2 Go DDR4)", price: 145 },
            { id: "crucial-p3plus", name: "Crucial P3 Plus 1 To", brand: "Crucial", query: "Crucial P3 Plus 1To", speedScore: 65, capacity: 1, pcie: "PCIe 4.0 x4", read: 5000, write: 3600, dram: "Non (HMB)", price: 65 }
        ]
    },
    mobo: {
        label: "Carte Mère",
        metrics: [
            { key: "featureScore", label: "Score Équipement / VRM", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "socket", label: "Socket", unit: "" },
            { key: "chipset", label: "Chipset", unit: "" },
            { key: "format", label: "Format", unit: "" },
            { key: "vrm", label: "Étages d'alimentation (VRM)", unit: "" },
            { key: "m2Slots", label: "Emplacements SSD M.2", unit: "ports", higherBetter: true },
            { key: "wifi", label: "Réseau & Sans-fil", unit: "" },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "x870-tomahawk", name: "MSI MAG X870 Tomahawk WiFi", brand: "MSI", query: "MSI MAG X870 Tomahawk WiFi", featureScore: 95, socket: "AM5", chipset: "AMD X870", format: "ATX", vrm: "14+2+1 Phases (80A)", m2Slots: 4, wifi: "Wi-Fi 7 + Ethernet 5G", price: 290 },
            { id: "b650-tuf", name: "ASUS TUF Gaming B650-Plus WiFi", brand: "ASUS", query: "ASUS TUF Gaming B650-Plus WiFi", featureScore: 82, socket: "AM5", chipset: "AMD B650", format: "ATX", vrm: "12+2 Phases (60A)", m2Slots: 3, wifi: "Wi-Fi 6 + Ethernet 2.5G", price: 180 },
            { id: "b650-gaming-plus", name: "MSI B650 Gaming Plus WiFi", brand: "MSI", query: "MSI B650 Gaming Plus WiFi", featureScore: 78, socket: "AM5", chipset: "AMD B650", format: "ATX", vrm: "12+2+1 Phases", m2Slots: 2, wifi: "Wi-Fi 6E + Ethernet 2.5G", price: 160 },
            { id: "z790-aorus", name: "Gigabyte Z790 AORUS Elite AX", brand: "Gigabyte", query: "Gigabyte Z790 AORUS Elite AX", featureScore: 88, socket: "LGA 1700", chipset: "Intel Z790", format: "ATX", vrm: "16+1+2 Phases (70A)", m2Slots: 4, wifi: "Wi-Fi 6E + Ethernet 2.5G", price: 240 }
        ]
    },
    psu: {
        label: "Alimentation PC",
        metrics: [
            { key: "qualityScore", label: "Indice Fiabilité / Rendement", unit: "pts", higherBetter: true, isBar: true, max: 100 },
            { key: "wattage", label: "Puissance Totale", unit: "W", higherBetter: true },
            { key: "cert", label: "Certification 80 PLUS", unit: "" },
            { key: "atx", label: "Norme & Câble GPU", unit: "" },
            { key: "modular", label: "Modularité", unit: "" },
            { key: "warranty", label: "Garantie Constructeur", unit: "ans", higherBetter: true },
            { key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
        ],
        items: [
            { id: "msi-a850g", name: "MSI MPG A850G PCIe5 850W", brand: "MSI", query: "MSI MPG A850G PCIE5", qualityScore: 92, wattage: 850, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0 (12VHPWR)", modular: "100% Modulaire", warranty: 10, price: 135 },
            { id: "corsair-rm1000x", name: "Corsair RM1000x Shift 1000W", brand: "Corsair", query: "Corsair RM1000x Shift", qualityScore: 96, wattage: 1000, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0", modular: "100% Modulaire (latéral)", warranty: 10, price: 195 },
            { id: "corsair-rm750e", name: "Corsair RM750e 750W", brand: "Corsair", query: "Corsair RM750e", qualityScore: 85, wattage: 750, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0", modular: "100% Modulaire", warranty: 7, price: 105 },
            { id: "msi-a650bn", name: "MSI MAG A650BN 650W", brand: "MSI", query: "MSI MAG A650BN 650W", qualityScore: 70, wattage: 650, cert: "80+ Bronze", atx: "ATX 2.4 (2x PCIe 8-pin)", modular: "Non modulaire", warranty: 5, price: 60 }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
    }

    const tabs = document.querySelectorAll(".comp-tab");
    const inputA = document.getElementById("inputCompA");
    const inputB = document.getElementById("inputCompB");
    const listA = document.getElementById("listCompA");
    const listB = document.getElementById("listCompB");
    const resultContainer = document.getElementById("comparisonResult");

    let currentCategory = "gpu";
    let selectedItemA = null;
    let selectedItemB = null;

    function populateInputs(category) {
        const items = HARDWARE_DB[category].items;
        const optionsHtml = items.map(item => `<option value="${item.name}">`).join("");
        listA.innerHTML = optionsHtml;
        listB.innerHTML = optionsHtml;

        selectedItemA = items[0];
        selectedItemB = items[1] || items[0];
        inputA.value = selectedItemA.name;
        inputB.value = selectedItemB.name;

        renderComparison();
    }

    function findMatchingItem(category, queryText) {
        const clean = queryText.trim().toLowerCase();
        if (!clean) return null;
        const items = HARDWARE_DB[category].items;
        return items.find(i => i.name.toLowerCase() === clean) ||
               items.find(i => i.name.toLowerCase().includes(clean));
    }

    function renderComparison() {
        const catData = HARDWARE_DB[currentCategory];
        if (!selectedItemA || !selectedItemB) return;

        let rowsHtml = catData.metrics.map(metric => {
            const valA = selectedItemA[metric.key];
            const valB = selectedItemB[metric.key];
            const displayA = metric.unit ? `${valA} ${metric.unit}` : valA;
            const displayB = metric.unit ? `${valB} ${metric.unit}` : valB;

            let winA = false;
            let winB = false;

            if (typeof valA === "number" && typeof valB === "number" && valA !== valB) {
                if (metric.higherBetter === true) {
                    winA = valA > valB;
                    winB = valB > valA;
                } else if (metric.higherBetter === false) {
                    winA = valA < valB;
                    winB = valB < valA;
                }
            }

            const barAHtml = metric.isBar ? `<div class="stat-bar"><div class="stat-fill ${winA ? 'winner-fill' : ''}" style="width: ${(valA / metric.max) * 100}%"></div></div>` : "";
            const barBHtml = metric.isBar ? `<div class="stat-bar"><div class="stat-fill ${winB ? 'winner-fill' : ''}" style="width: ${(valB / metric.max) * 100}%"></div></div>` : "";

            return `
                <div class="stat-row">
                    <div class="stat-cell left ${winA ? 'stat-winner' : ''}">
                        <span class="stat-val">${displayA}</span>
                        ${barAHtml}
                    </div>
                    <div class="stat-label">${metric.label}</div>
                    <div class="stat-cell right ${winB ? 'stat-winner' : ''}">
                        <span class="stat-val">${displayB}</span>
                        ${barBHtml}
                    </div>
                </div>
            `;
        }).join("");

        resultContainer.innerHTML = `
            <div class="comp-header-grid">
                <div class="comp-product-card">
                    <span class="badge">${selectedItemA.brand}</span>
                    <h2>${selectedItemA.name}</h2>
                    <a href="${createAmazonLink(selectedItemA.query)}" target="_blank" rel="nofollow sponsored noopener" class="btn btn-primary btn-full">Voir le prix sur Amazon</a>
                </div>
                <div class="comp-product-card">
                    <span class="badge">${selectedItemB.brand}</span>
                    <h2>${selectedItemB.name}</h2>
                    <a href="${createAmazonLink(selectedItemB.query)}" target="_blank" rel="nofollow sponsored noopener" class="btn btn-primary btn-full">Voir le prix sur Amazon</a>
                </div>
            </div>
            <div class="stats-table card">
                ${rowsHtml}
            </div>
        `;
    }

    inputA.addEventListener("input", () => {
        const match = findMatchingItem(currentCategory, inputA.value);
        if (match) {
            selectedItemA = match;
            renderComparison();
        }
    });

    inputB.addEventListener("input", () => {
        const match = findMatchingItem(currentCategory, inputB.value);
        if (match) {
            selectedItemB = match;
            renderComparison();
        }
    });

    document.querySelectorAll(".clear-input-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetInput = document.getElementById(btn.getAttribute("data-target"));
            if (targetInput) {
                targetInput.value = "";
                targetInput.focus();
            }
        });
    });

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentCategory = tab.getAttribute("data-cat");
            populateInputs(currentCategory);
        });
    });

    populateInputs(currentCategory);
});
