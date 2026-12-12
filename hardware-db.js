const HARDWARE_DB = {
    gpu: {
        label: "Cartes Graphiques (GPU)",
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
            // Série RTX 5000
            { name: "NVIDIA GeForce RTX 5090", brand: "NVIDIA", query: "RTX 5090", score1080: 100, score1440: 100, score4k: 100, rtScore: 100, vram: 32, memType: "GDDR7 512-bit", boostClock: 2410, tdp: 575, upscaling: "DLSS 4 + Multi Frame Gen", price: 2350 },
            { name: "NVIDIA GeForce RTX 5080", brand: "NVIDIA", query: "RTX 5080", score1080: 88, score1440: 85, score4k: 80, rtScore: 84, vram: 16, memType: "GDDR7 256-bit", boostClock: 2620, tdp: 360, upscaling: "DLSS 4 + Multi Frame Gen", price: 1250 },
            { name: "NVIDIA GeForce RTX 5070 Ti", brand: "NVIDIA", query: "RTX 5070 Ti", score1080: 80, score1440: 76, score4k: 68, rtScore: 74, vram: 16, memType: "GDDR7 256-bit", boostClock: 2450, tdp: 300, upscaling: "DLSS 4 + Multi Frame Gen", price: 880 },
            { name: "NVIDIA GeForce RTX 5070", brand: "NVIDIA", query: "RTX 5070", score1080: 71, score1440: 65, score4k: 53, rtScore: 63, vram: 12, memType: "GDDR7 192-bit", boostClock: 2510, tdp: 250, upscaling: "DLSS 4 + Multi Frame Gen", price: 650 },
            // Série RTX 4000
            { name: "NVIDIA GeForce RTX 4090", brand: "NVIDIA", query: "RTX 4090", score1080: 93, score1440: 91, score4k: 87, rtScore: 90, vram: 24, memType: "GDDR6X 384-bit", boostClock: 2520, tdp: 450, upscaling: "DLSS 3.5 + Frame Gen", price: 1950 },
            { name: "NVIDIA GeForce RTX 4080 Super", brand: "NVIDIA", query: "RTX 4080 Super", score1080: 82, score1440: 78, score4k: 72, rtScore: 76, vram: 16, memType: "GDDR6X 256-bit", boostClock: 2550, tdp: 320, upscaling: "DLSS 3.5 + Frame Gen", price: 1050 },
            { name: "NVIDIA GeForce RTX 4070 Ti Super", brand: "NVIDIA", query: "RTX 4070 Ti Super", score1080: 76, score1440: 72, score4k: 62, rtScore: 70, vram: 16, memType: "GDDR6X 256-bit", boostClock: 2610, tdp: 285, upscaling: "DLSS 3.5 + Frame Gen", price: 850 },
            { name: "NVIDIA GeForce RTX 4070 Super", brand: "NVIDIA", query: "RTX 4070 Super", score1080: 70, score1440: 64, score4k: 52, rtScore: 62, vram: 12, memType: "GDDR6X 192-bit", boostClock: 2475, tdp: 220, upscaling: "DLSS 3.5 + Frame Gen", price: 630 },
            { name: "NVIDIA GeForce RTX 4070", brand: "NVIDIA", query: "RTX 4070", score1080: 63, score1440: 56, score4k: 44, rtScore: 54, vram: 12, memType: "GDDR6X 192-bit", boostClock: 2475, tdp: 200, upscaling: "DLSS 3.5 + Frame Gen", price: 560 },
            { name: "NVIDIA GeForce RTX 4060 Ti 16 Go", brand: "NVIDIA", query: "RTX 4060 Ti 16Go", score1080: 54, score1440: 45, score4k: 31, rtScore: 42, vram: 16, memType: "GDDR6 128-bit", boostClock: 2535, tdp: 165, upscaling: "DLSS 3.5 + Frame Gen", price: 460 },
            { name: "NVIDIA GeForce RTX 4060", brand: "NVIDIA", query: "RTX 4060", score1080: 46, score1440: 35, score4k: 22, rtScore: 34, vram: 8, memType: "GDDR6 128-bit", boostClock: 2460, tdp: 115, upscaling: "DLSS 3.5 + Frame Gen", price: 310 },
            // Série RTX 3000 & 2000
            { name: "NVIDIA GeForce RTX 3080", brand: "NVIDIA", query: "RTX 3080", score1080: 64, score1440: 58, score4k: 47, rtScore: 50, vram: 10, memType: "GDDR6X 320-bit", boostClock: 1710, tdp: 320, upscaling: "DLSS 2 / 3.5", price: 450 },
            { name: "NVIDIA GeForce RTX 3070", brand: "NVIDIA", query: "RTX 3070", score1080: 55, score1440: 47, score4k: 34, rtScore: 41, vram: 8, memType: "GDDR6 256-bit", boostClock: 1725, tdp: 220, upscaling: "DLSS 2 / 3.5", price: 360 },
            { name: "NVIDIA GeForce RTX 3060 12 Go", brand: "NVIDIA", query: "RTX 3060 12Go", score1080: 41, score1440: 31, score4k: 19, rtScore: 28, vram: 12, memType: "GDDR6 192-bit", boostClock: 1777, tdp: 170, upscaling: "DLSS 2 / 3.5", price: 280 },
            { name: "NVIDIA GeForce RTX 2060 Super", brand: "NVIDIA", query: "RTX 2060 Super", score1080: 36, score1440: 26, score4k: 15, rtScore: 22, vram: 8, memType: "GDDR6 256-bit", boostClock: 1650, tdp: 175, upscaling: "DLSS 2", price: 220 },
            // AMD Radeon RX 9000, 7000 & 6000
            { name: "AMD Radeon RX 9070 XT", brand: "AMD", query: "Radeon RX 9070 XT", score1080: 79, score1440: 75, score4k: 66, rtScore: 64, vram: 16, memType: "GDDR6 256-bit", boostClock: 2970, tdp: 304, upscaling: "FSR 4 + Frame Gen", price: 690 },
            { name: "AMD Radeon RX 9070", brand: "AMD", query: "Radeon RX 9070", score1080: 72, score1440: 67, score4k: 56, rtScore: 56, vram: 16, memType: "GDDR6 256-bit", boostClock: 2520, tdp: 220, upscaling: "FSR 4 + Frame Gen", price: 590 },
            { name: "AMD Radeon RX 7900 XTX", brand: "AMD", query: "Radeon RX 7900 XTX", score1080: 84, score1440: 81, score4k: 75, rtScore: 62, vram: 24, memType: "GDDR6 384-bit", boostClock: 2500, tdp: 355, upscaling: "FSR 3.1 + Frame Gen", price: 960 },
            { name: "AMD Radeon RX 7900 GRE", brand: "AMD", query: "Radeon RX 7900 GRE", score1080: 72, score1440: 66, score4k: 54, rtScore: 48, vram: 16, memType: "GDDR6 256-bit", boostClock: 2245, tdp: 260, upscaling: "FSR 3.1 + Frame Gen", price: 580 },
            { name: "AMD Radeon RX 7800 XT", brand: "AMD", query: "Radeon RX 7800 XT", score1080: 67, score1440: 60, score4k: 48, rtScore: 44, vram: 16, memType: "GDDR6 256-bit", boostClock: 2430, tdp: 263, upscaling: "FSR 3.1 + Frame Gen", price: 510 },
            { name: "AMD Radeon RX 7700 XT", brand: "AMD", query: "Radeon RX 7700 XT", score1080: 60, score1440: 52, score4k: 39, rtScore: 38, vram: 12, memType: "GDDR6 192-bit", boostClock: 2544, tdp: 245, upscaling: "FSR 3.1 + Frame Gen", price: 420 },
            { name: "AMD Radeon RX 7600 XT", brand: "AMD", query: "Radeon RX 7600 XT", score1080: 48, score1440: 38, score4k: 25, rtScore: 28, vram: 16, memType: "GDDR6 128-bit", boostClock: 2755, tdp: 190, upscaling: "FSR 3.1 + Frame Gen", price: 340 },
            { name: "AMD Radeon RX 6750 XT", brand: "AMD", query: "Radeon RX 6750 XT", score1080: 53, score1440: 44, score4k: 31, rtScore: 29, vram: 12, memType: "GDDR6 192-bit", boostClock: 2600, tdp: 250, upscaling: "FSR 3.1", price: 330 },
            { name: "AMD Radeon RX 6600", brand: "AMD", query: "Radeon RX 6600", score1080: 38, score1440: 27, score4k: 16, rtScore: 18, vram: 8, memType: "GDDR6 128-bit", boostClock: 2491, tdp: 132, upscaling: "FSR 3.1", price: 210 },
            // Intel Arc
            { name: "Intel Arc B580 12 Go", brand: "Intel", query: "Intel Arc B580", score1080: 51, score1440: 42, score4k: 28, rtScore: 36, vram: 12, memType: "GDDR6 192-bit", boostClock: 2670, tdp: 190, upscaling: "XeSS 2 + Frame Gen", price: 290 }
        ]
    },
    cpu: {
        label: "Processeurs (CPU)",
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
            // AMD Ryzen 9000 & 7000
            { name: "AMD Ryzen 7 9800X3D", brand: "AMD", query: "AMD Ryzen 7 9800X3D", gamingScore: 100, appScore: 76, cores: "8 Cœurs / 16 Threads", boostClock: 5.2, cacheL3: 96, socket: "AM5", tdp: 120, price: 530 },
            { name: "AMD Ryzen 9 9950X3D", brand: "AMD", query: "AMD Ryzen 9 9950X3D", gamingScore: 99, appScore: 100, cores: "16 Cœurs / 32 Threads", boostClock: 5.7, cacheL3: 128, socket: "AM5", tdp: 170, price: 780 },
            { name: "AMD Ryzen 9 9950X", brand: "AMD", query: "AMD Ryzen 9 9950X", gamingScore: 87, appScore: 99, cores: "16 Cœurs / 32 Threads", boostClock: 5.7, cacheL3: 64, socket: "AM5", tdp: 170, price: 650 },
            { name: "AMD Ryzen 7 9700X", brand: "AMD", query: "AMD Ryzen 7 9700X", gamingScore: 84, appScore: 72, cores: "8 Cœurs / 16 Threads", boostClock: 5.5, cacheL3: 32, socket: "AM5", tdp: 65, price: 340 },
            { name: "AMD Ryzen 5 9600X", brand: "AMD", query: "AMD Ryzen 5 9600X", gamingScore: 81, appScore: 60, cores: "6 Cœurs / 12 Threads", boostClock: 5.4, cacheL3: 32, socket: "AM5", tdp: 65, price: 250 },
            { name: "AMD Ryzen 7 7800X3D", brand: "AMD", query: "AMD Ryzen 7 7800X3D", gamingScore: 92, appScore: 68, cores: "8 Cœurs / 16 Threads", boostClock: 5.0, cacheL3: 96, socket: "AM5", tdp: 120, price: 420 },
            { name: "AMD Ryzen 7 7700X", brand: "AMD", query: "AMD Ryzen 7 7700X", gamingScore: 80, appScore: 69, cores: "8 Cœurs / 16 Threads", boostClock: 5.4, cacheL3: 32, socket: "AM5", tdp: 105, price: 290 },
            { name: "AMD Ryzen 5 7600X", brand: "AMD", query: "AMD Ryzen 5 7600X", gamingScore: 78, appScore: 57, cores: "6 Cœurs / 12 Threads", boostClock: 5.3, cacheL3: 32, socket: "AM5", tdp: 105, price: 215 },
            { name: "AMD Ryzen 5 7600", brand: "AMD", query: "AMD Ryzen 5 7600", gamingScore: 76, appScore: 55, cores: "6 Cœurs / 12 Threads", boostClock: 5.1, cacheL3: 32, socket: "AM5", tdp: 65, price: 195 },
            { name: "AMD Ryzen 5 7500F", brand: "AMD", query: "AMD Ryzen 5 7500F", gamingScore: 75, appScore: 54, cores: "6 Cœurs / 12 Threads", boostClock: 5.0, cacheL3: 32, socket: "AM5", tdp: 65, price: 165 },
            { name: "AMD Ryzen 7 5700X3D", brand: "AMD", query: "AMD Ryzen 7 5700X3D", gamingScore: 77, appScore: 56, cores: "8 Cœurs / 16 Threads", boostClock: 4.1, cacheL3: 96, socket: "AM4", tdp: 105, price: 220 },
            { name: "AMD Ryzen 7 5800X", brand: "AMD", query: "AMD Ryzen 7 5800X", gamingScore: 66, appScore: 58, cores: "8 Cœurs / 16 Threads", boostClock: 4.7, cacheL3: 32, socket: "AM4", tdp: 105, price: 180 },
            { name: "AMD Ryzen 5 5600", brand: "AMD", query: "AMD Ryzen 5 5600", gamingScore: 62, appScore: 46, cores: "6 Cœurs / 12 Threads", boostClock: 4.4, cacheL3: 32, socket: "AM4", tdp: 65, price: 120 },
            { name: "AMD Ryzen 5 3600", brand: "AMD", query: "AMD Ryzen 5 3600", gamingScore: 50, appScore: 38, cores: "6 Cœurs / 12 Threads", boostClock: 4.2, cacheL3: 32, socket: "AM4", tdp: 65, price: 85 },
            { name: "Intel Core Ultra 9 285K", brand: "Intel", query: "Intel Core Ultra 9 285K", gamingScore: 84, appScore: 98, cores: "24 Cœurs (8P+16E)", boostClock: 5.7, cacheL3: 36, socket: "LGA 1851", tdp: 125, price: 640 },
            { name: "Intel Core Ultra 7 265K", brand: "Intel", query: "Intel Core Ultra 7 265K", gamingScore: 81, appScore: 89, cores: "20 Cœurs (8P+12E)", boostClock: 5.5, cacheL3: 30, socket: "LGA 1851", tdp: 125, price: 420 },
            { name: "Intel Core i9-14900K", brand: "Intel", query: "Intel Core i9 14900K", gamingScore: 89, appScore: 95, cores: "24 Cœurs / 32 Threads", boostClock: 6.0, cacheL3: 36, socket: "LGA 1700", tdp: 125, price: 520 },
            { name: "Intel Core i7-14700K", brand: "Intel", query: "Intel Core i7 14700K", gamingScore: 85, appScore: 88, cores: "20 Cœurs / 28 Threads", boostClock: 5.6, cacheL3: 33, socket: "LGA 1700", tdp: 125, price: 390 },
            { name: "Intel Core i5-14600K", brand: "Intel", query: "Intel Core i5 14600K", gamingScore: 80, appScore: 72, cores: "14 Cœurs / 20 Threads", boostClock: 5.3, cacheL3: 24, socket: "LGA 1700", tdp: 125, price: 260 },
            { name: "Intel Core i5-13400F", brand: "Intel", query: "Intel Core i5 13400F", gamingScore: 68, appScore: 56, cores: "10 Cœurs / 16 Threads", boostClock: 4.6, cacheL3: 20, socket: "LGA 1700", tdp: 65, price: 175 },
            { name: "Intel Core i5-12400F", brand: "Intel", query: "Intel Core i5 12400F", gamingScore: 63, appScore: 47, cores: "6 Cœurs / 12 Threads", boostClock: 4.4, cacheL3: 18, socket: "LGA 1700", tdp: 65, price: 125 }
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
            { name: "Corsair Vengeance 32 Go DDR5 6000 CL30", brand: "Corsair", query: "Corsair Vengeance 32Go DDR5 6000 CL30", perfScore: 95, capacity: 32, type: "DDR5 (2x16 Go)", speed: 6000, cas: 30, profile: "AMD EXPO & Intel XMP", price: 115 },
            { name: "G.Skill Trident Z5 Neo 32 Go DDR5 6000 CL30", brand: "G.Skill", query: "G.Skill Trident Z5 Neo 32Go DDR5 6000 CL30", perfScore: 96, capacity: 32, type: "DDR5 (2x16 Go)", speed: 6000, cas: 30, profile: "AMD EXPO", price: 125 },
            { name: "G.Skill Trident Z5 32 Go DDR5 6400 CL32", brand: "G.Skill", query: "G.Skill Trident Z5 32Go DDR5 6400", perfScore: 97, capacity: 32, type: "DDR5 (2x16 Go)", speed: 6400, cas: 32, profile: "Intel XMP 3.0", price: 130 },
            { name: "Corsair Dominator Titanium 32 Go DDR5 7200 CL34", brand: "Corsair", query: "Corsair Dominator 32Go DDR5 7200", perfScore: 100, capacity: 32, type: "DDR5 (2x16 Go)", speed: 7200, cas: 34, profile: "Intel XMP 3.0", price: 185 },
            { name: "Corsair Vengeance 64 Go DDR5 6000 CL30", brand: "Corsair", query: "Corsair Vengeance 64Go DDR5 6000 CL30", perfScore: 98, capacity: 64, type: "DDR5 (2x32 Go)", speed: 6000, cas: 30, profile: "AMD EXPO & Intel XMP", price: 220 },
            { name: "Crucial Pro 32 Go DDR5 5600 CL46", brand: "Crucial", query: "Crucial Pro 32Go DDR5 5600", perfScore: 76, capacity: 32, type: "DDR5 (2x16 Go)", speed: 5600, cas: 46, profile: "Plug & Play / XMP / EXPO", price: 95 },
            { name: "Kingston Fury Beast 16 Go DDR5 5200 CL40", brand: "Kingston", query: "Kingston Fury Beast 16Go DDR5 5200", perfScore: 70, capacity: 16, type: "DDR5 (2x8 Go)", speed: 5200, cas: 40, profile: "Intel XMP 3.0", price: 65 },
            { name: "Corsair Vengeance LPX 32 Go DDR4 3600 CL18", brand: "Corsair", query: "Corsair Vengeance LPX 32Go DDR4 3600", perfScore: 72, capacity: 32, type: "DDR4 (2x16 Go)", speed: 3600, cas: 18, profile: "Intel XMP 2.0", price: 78 },
            { name: "Corsair Vengeance LPX 16 Go DDR4 3200 CL16", brand: "Corsair", query: "Corsair Vengeance LPX 16Go DDR4 3200", perfScore: 64, capacity: 16, type: "DDR4 (2x8 Go)", speed: 3200, cas: 16, profile: "Intel XMP 2.0", price: 42 }
        ]
    },
    ssd: {
        label: "Stockage SSD",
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
            { name: "Crucial T705 2 To PCIe Gen5", brand: "Crucial", query: "Crucial T705 2To", speedScore: 100, capacity: 2, pcie: "PCIe 5.0 x4", read: 14500, write: 12700, dram: "Oui (LPDDR4)", price: 290 },
            { name: "Samsung 990 Pro 2 To", brand: "Samsung", query: "Samsung 990 Pro 2To", speedScore: 88, capacity: 2, pcie: "PCIe 4.0 x4", read: 7450, write: 6900, dram: "Oui (2 Go LPDDR4)", price: 165 },
            { name: "Samsung 990 Pro 4 To", brand: "Samsung", query: "Samsung 990 Pro 4To", speedScore: 90, capacity: 4, pcie: "PCIe 4.0 x4", read: 7450, write: 6900, dram: "Oui (4 Go LPDDR4)", price: 310 },
            { name: "WD Black SN850X 2 To", brand: "Western Digital", query: "WD Black SN850X 2To", speedScore: 86, capacity: 2, pcie: "PCIe 4.0 x4", read: 7300, write: 6600, dram: "Oui (2 Go DDR4)", price: 145 },
            { name: "Kingston Fury Renegade 2 To", brand: "Kingston", query: "Kingston Fury Renegade 2To", speedScore: 85, capacity: 2, pcie: "PCIe 4.0 x4", read: 7300, write: 7000, dram: "Oui (DDR4)", price: 150 },
            { name: "Crucial P3 Plus 1 To", brand: "Crucial", query: "Crucial P3 Plus 1To", speedScore: 65, capacity: 1, pcie: "PCIe 4.0 x4", read: 5000, write: 3600, dram: "Non (HMB)", price: 65 },
            { name: "Kingston NV2 1 To", brand: "Kingston", query: "Kingston NV2 1To", speedScore: 55, capacity: 1, pcie: "PCIe 4.0 x4", read: 3500, write: 2100, dram: "Non (HMB)", price: 58 },
            { name: "Samsung 870 EVO 1 To (SATA)", brand: "Samsung", query: "Samsung 870 EVO 1To", speedScore: 35, capacity: 1, pcie: "SATA III 2.5 pouces", read: 560, write: 530, dram: "Oui (1 Go DDR4)", price: 85 }
        ]
    },
    mobo: {
        label: "Cartes Mères",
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
            { name: "ASUS ROG Crosshair X870E Hero", brand: "ASUS", query: "ASUS ROG Crosshair X870E Hero", featureScore: 100, socket: "AM5", chipset: "AMD X870E", format: "ATX", vrm: "18+2+2 Phases (110A)", m2Slots: 5, wifi: "Wi-Fi 7 + Ethernet 5G/2.5G", price: 650 },
            { name: "MSI MAG X870 Tomahawk WiFi", brand: "MSI", query: "MSI MAG X870 Tomahawk WiFi", featureScore: 92, socket: "AM5", chipset: "AMD X870", format: "ATX", vrm: "14+2+1 Phases (80A)", m2Slots: 4, wifi: "Wi-Fi 7 + Ethernet 5G", price: 290 },
{ name: "ASUS TUF Gaming B650-Plus WiFi", brand: "ASUS", query: "ASUS TUF Gaming B650-Plus WiFi", featureScore: 82, socket: "AM5", chipset: "AMD B650", format: "ATX", vrm: "12+2 Phases (60A)", m2Slots: 3, wifi: "Wi-Fi 6 + Ethernet 2.5G", price: 180 },
{ name: "MSI B650 Gaming Plus WiFi", brand: "MSI", query: "MSI B650 Gaming Plus WiFi", featureScore: 78, socket: "AM5", chipset: "AMD B650", format: "ATX", vrm: "12+2+1 Phases", m2Slots: 2, wifi: "Wi-Fi 6E + Ethernet 2.5G", price: 160 },
{ name: "Gigabyte B650M DS3H (Micro-ATX)", brand: "Gigabyte", query: "Gigabyte B650M DS3H", featureScore: 70, socket: "AM5", chipset: "AMD B650", format: "Micro-ATX", vrm: "6+2+1 Phases", m2Slots: 2, wifi: "Ethernet 2.5G", price: 135 },
{ name: "MSI MAG B550 Tomahawk (AM4)", brand: "MSI", query: "MSI MAG B550 Tomahawk", featureScore: 76, socket: "AM4", chipset: "AMD B550", format: "ATX", vrm: "10+2+1 Phases", m2Slots: 2, wifi: "Ethernet 2.5G + 1G", price: 130 },
{ name: "ASUS ROG Strix Z890-E Gaming WiFi", brand: "ASUS", query: "ASUS ROG Strix Z890-E Gaming", featureScore: 96, socket: "LGA 1851", chipset: "Intel Z890", format: "ATX", vrm: "18+1+2 Phases (110A)", m2Slots: 7, wifi: "Wi-Fi 7 + Ethernet 5G", price: 490 },
{ name: "Gigabyte Z790 AORUS Elite AX", brand: "Gigabyte", query: "Gigabyte Z790 AORUS Elite AX", featureScore: 88, socket: "LGA 1700", chipset: "Intel Z790", format: "ATX", vrm: "16+1+2 Phases (70A)", m2Slots: 4, wifi: "Wi-Fi 6E + Ethernet 2.5G", price: 240 }
]
},
psu: {
label: "Alimentations (PSU)",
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
{ name: "be quiet! Dark Power Pro 13 1300W", brand: "be quiet!", query: "be quiet Dark Power Pro 13 1300W", qualityScore: 100, wattage: 1300, cert: "80+ Titanium", atx: "ATX 3.0 / PCIe 5.0 (2x 12VHPWR)", modular: "100% Modulaire", warranty: 10, price: 380 },
{ name: "Corsair RM1000x Shift 1000W", brand: "Corsair", query: "Corsair RM1000x Shift", qualityScore: 96, wattage: 1000, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0", modular: "100% Modulaire (latéral)", warranty: 10, price: 195 },
{ name: "MSI MPG A850G PCIe5 850W", brand: "MSI", query: "MSI MPG A850G PCIE5", qualityScore: 92, wattage: 850, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0 (12VHPWR)", modular: "100% Modulaire", warranty: 10, price: 135 },
{ name: "Corsair RM750e 750W", brand: "Corsair", query: "Corsair RM750e", qualityScore: 85, wattage: 750, cert: "80+ Gold", atx: "ATX 3.1 / PCIe 5.1", modular: "100% Modulaire", warranty: 7, price: 105 },
{ name: "be quiet! Pure Power 12 M 750W", brand: "be quiet!", query: "be quiet Pure Power 12 M 750W", qualityScore: 88, wattage: 750, cert: "80+ Gold", atx: "ATX 3.0 / PCIe 5.0", modular: "100% Modulaire", warranty: 10, price: 115 },
{ name: "MSI MAG A650BN 650W", brand: "MSI", query: "MSI MAG A650BN 650W", qualityScore: 70, wattage: 650, cert: "80+ Bronze", atx: "ATX 2.4 (2x PCIe 8-pin)", modular: "Non modulaire", warranty: 5, price: 60 }
]
},
cooler: {
label: "Refroidissement (CPU)",
metrics: [
{ key: "coolScore", label: "Indice Refroidissement", unit: "pts", higherBetter: true, isBar: true, max: 100 },
{ key: "type", label: "Type", unit: "" },
{ key: "size", label: "Format / Radiateur", unit: "" },
{ key: "tdpMax", label: "Capacité Dissipation", unit: "W", higherBetter: true },
{ key: "noise", label: "Niveau Sonore Max", unit: "dBA", higherBetter: false },
{ key: "rgb", label: "Éclairage RGB", unit: "" },
{ key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
],
items: [
{ name: "Arctic Liquid Freezer III 360", brand: "Arctic", query: "Arctic Liquid Freezer III 360", coolScore: 98, type: "Watercooling AIO", size: "360 mm (3x 120mm)", tdpMax: 320, noise: 24, rgb: "Version Noire ou A-RGB", price: 95 },
{ name: "NZXT Kraken Elite 360 RGB", brand: "NZXT", query: "NZXT Kraken Elite 360", coolScore: 95, type: "Watercooling AIO", size: "360 mm + Écran LCD", tdpMax: 300, noise: 28, rgb: "A-RGB + Écran Personnalisable", price: 270 },
{ name: "Corsair iCUE H100i Elite Capellix XT", brand: "Corsair", query: "Corsair H100i Elite Capellix XT", coolScore: 86, type: "Watercooling AIO", size: "240 mm (2x 120mm)", tdpMax: 250, noise: 30, rgb: "A-RGB complet", price: 145 },
{ name: "Noctua NH-D15 G2", brand: "Noctua", query: "Noctua NH-D15 G2", coolScore: 92, type: "Ventirad Double Tour", size: "2x 140mm (Hauteur 168mm)", tdpMax: 280, noise: 24, rgb: "Non (Marron/Beige)", price: 149 },
{ name: "Thermalright Peerless Assassin 120 SE", brand: "Thermalright", query: "Thermalright Peerless Assassin 120 SE", coolScore: 84, type: "Ventirad Double Tour", size: "2x 120mm (Hauteur 155mm)", tdpMax: 240, noise: 26, rgb: "Noir ou A-RGB", price: 40 },
{ name: "be quiet! Pure Rock 2", brand: "be quiet!", query: "be quiet Pure Rock 2", coolScore: 68, type: "Ventirad Simple Tour", size: "1x 120mm (Hauteur 155mm)", tdpMax: 150, noise: 26, rgb: "Non (Noir ou Argent)", price: 42 }
]
},
case: {
label: "Boîtiers PC",
metrics: [
{ key: "airflowScore", label: "Indice Airflow & Conception", unit: "pts", higherBetter: true, isBar: true, max: 100 },
{ key: "format", label: "Compatibilité Carte Mère", unit: "" },
{ key: "gpuMax", label: "Longueur GPU Max", unit: "mm", higherBetter: true },
{ key: "fans", label: "Ventilateurs inclus", unit: "" },
{ key: "aioSupport", label: "Radiateur AIO Max", unit: "" },
{ key: "price", label: "Prix moyen constaté", unit: "€", higherBetter: false }
],
items: [
{ name: "Lian Li O11 Vision / Dynamic EVO", brand: "Lian Li", query: "Lian Li O11 Dynamic EVO", airflowScore: 95, format: "E-ATX / ATX / Micro-ATX", gpuMax: 426, fans: "0 (Boîtier vitrine modulaire)", aioSupport: "Jusqu'à 3x 360 mm", price: 165 },
{ name: "NZXT H6 Flow", brand: "NZXT", query: "NZXT H6 Flow", airflowScore: 93, format: "ATX / Micro-ATX / Mini-ITX", gpuMax: 365, fans: "3x 120mm inclinés inclus", aioSupport: "360 mm (haut)", price: 115 },
{ name: "Fractal Design North", brand: "Fractal Design", query: "Fractal Design North", airflowScore: 90, format: "ATX / Micro-ATX / Mini-ITX", gpuMax: 355, fans: "2x 140mm Aspect PWM inclus", aioSupport: "360 mm (façade) / 240 mm (haut)", price: 145 },
{ name: "Corsair 4000D Airflow", brand: "Corsair", query: "Corsair 4000D Airflow", airflowScore: 88, format: "ATX / Micro-ATX / Mini-ITX", gpuMax: 360, fans: "2x 120mm AirGuide inclus", aioSupport: "360 mm (façade) / 280 mm (haut)", price: 95 },
{ name: "Phanteks XT Pro Ultra", brand: "Phanteks", query: "Phanteks XT Pro Ultra", airflowScore: 89, format: "E-ATX / ATX / Micro-ATX", gpuMax: 415, fans: "4x 140mm D-RGB inclus", aioSupport: "360 mm (haut)", price: 75 }
]
}
};