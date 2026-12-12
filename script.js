// Remplace par ton vrai identifiant Amazon Partenaires quand ton compte sera validé
const AMAZON_TAG = "pixelbench-21";

// Génère un lien de recherche affilié valide sur Amazon France
function createAmazonLink(productQuery) {
    const encoded = encodeURIComponent(productQuery);
    const domain = "https://amazon.fr";
    const path = "/s?k=";
    return domain + path + encoded + "&tag=" + AMAZON_TAG;
}

const CONFIGS_DATA = {
    essentielle: {
        tag: "1080p Ultra",
        title: "Config Essentielle",
        total: "~ 950 €",
        parts: [
            { type: "Processeur (CPU)", name: "AMD Ryzen 5 7600", price: "200 €", query: "AMD Ryzen 5 7600" },
            { type: "Carte Graphique (GPU)", name: "AMD Radeon RX 7600 XT 16 Go", price: "340 €", query: "Radeon RX 7600 XT" },
            { type: "Carte Mère", name: "MSI B650 Gaming Plus WiFi", price: "160 €", query: "MSI B650 Gaming Plus WiFi" },
            { type: "Mémoire RAM", name: "Corsair Vengeance 32 Go DDR5 6000 MHz", price: "110 €", query: "32Go DDR5 6000MHz CL30" },
            { type: "Stockage SSD", name: "Crucial P3 Plus 1 To NVMe Gen4", price: "65 €", query: "Crucial P3 Plus 1To NVMe" },
            { type: "Alimentation", name: "MSI MAG A650BN 650W 80+ Bronze", price: "60 €", query: "MSI MAG A650BN 650W" },
            { type: "Boîtier", name: "Phanteks XT Pro Ultra", price: "75 €", query: "Phanteks XT Pro Ultra" }
        ]
    },
    performance: {
        tag: "1440p Haute Fréquence",
        title: "Config Performance",
        total: "~ 1 550 €",
        parts: [
            { type: "Processeur (CPU)", name: "AMD Ryzen 7 7800X3D", price: "420 €", query: "AMD Ryzen 7 7800X3D" },
            { type: "Carte Graphique (GPU)", name: "NVIDIA RTX 4070 Super 12 Go", price: "630 €", query: "RTX 4070 Super" },
            { type: "Carte Mère", name: "ASUS TUF Gaming B650-Plus WiFi", price: "180 €", query: "ASUS TUF Gaming B650-Plus WiFi" },
            { type: "Mémoire RAM", name: "G.Skill Flare X5 32 Go DDR5 6000 CL30", price: "115 €", query: "32Go DDR5 6000MHz CL30" },
            { type: "Refroidissement", name: "Thermalright Peerless Assassin 120 SE", price: "40 €", query: "Thermalright Peerless Assassin 120 SE" },
            { type: "Stockage SSD", name: "WD Black SN850X 2 To NVMe Gen4", price: "145 €", query: "WD Black SN850X 2To" },
            { type: "Alimentation & Boîtier", name: "Corsair RM750e + Corsair 4000D Airflow", price: "200 €", query: "Corsair RM750e" }
        ]
    },
    extreme: {
        tag: "4K Sans Compromis",
        title: "Config Extrême",
        total: "~ 2 600 €",
        parts: [
            { type: "Processeur (CPU)", name: "AMD Ryzen 7 9800X3D", price: "530 €", query: "AMD Ryzen 7 9800X3D" },
            { type: "Carte Graphique (GPU)", name: "NVIDIA GeForce RTX 5080 16 Go", price: "1 250 €", query: "RTX 5080" },
            { type: "Carte Mère", name: "MSI MAG X870 Tomahawk WiFi", price: "290 €", query: "MSI MAG X870 Tomahawk WiFi" },
            { type: "Mémoire RAM", name: "Corsair Vengeance 32 Go DDR5 6000 CL30", price: "120 €", query: "32Go DDR5 6000MHz CL30" },
            { type: "Refroidissement", name: "Arctic Liquid Freezer III 360", price: "95 €", query: "Arctic Liquid Freezer III 360" },
            { type: "Stockage SSD", name: "Samsung 990 Pro 2 To NVMe Gen4", price: "165 €", query: "Samsung 990 Pro 2To" },
            { type: "Alimentation & Boîtier", name: "MSI MPG A850G PCIe5 + NZXT H6 Flow", price: "240 €", query: "MSI MPG A850G PCIE5" }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Menu mobile
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    // Gestion de la modale de configuration
    const modal = document.getElementById("configModal");
    const modalBody = document.getElementById("modalBody");
    const modalClose = document.getElementById("modalClose");
    const modalBackdrop = document.getElementById("modalBackdrop");

    document.querySelectorAll(".open-config-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const configKey = btn.getAttribute("data-config");
            const data = CONFIGS_DATA[configKey];
            if (!data || !modal || !modalBody) return;

            const partsHtml = data.parts.map(part => `
                <div class="part-row">
                    <div class="part-info">
                        <span class="part-type">${part.type}</span>
                        <span class="part-name">${part.name}</span>
                    </div>
                    <div class="part-actions">
                        <span class="part-price">${part.price}</span>
                        <a href="${createAmazonLink(part.query)}" target="_blank" rel="nofollow sponsored noopener" class="btn-buy">Voir le prix</a>
                    </div>
                </div>
            `).join("");

            modalBody.innerHTML = `
                <div class="modal-header">
                    <span class="badge">${data.tag}</span>
                    <h3>${data.title}</h3>
                    <div class="modal-total">Budget estimé : ${data.total}</div>
                </div>
                <div class="parts-table">
                    ${partsHtml}
                </div>
                <p class="modal-disclaimer">Les prix sont indicatifs et peuvent varier chez les marchands. Liens affiliés permettant de soutenir PixelBench.</p>
            `;

            modal.classList.add("active");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    function closeModal() {
        if (!modal) return;
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
});

