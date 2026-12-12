const AMAZON_TAG = "pixelbench-21";

function createAmazonLink(productQuery) {
    const encoded = encodeURIComponent(productQuery);
    const parts = ["https:", "", "www.amazon.fr", "s?k=" + encoded + "&tag=" + AMAZON_TAG];
    return parts.join("/");
}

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

    function buildCustomItem(nameText, category) {
        const cleanName = nameText.trim();
        const customObj = {
            name: cleanName,
            brand: "Recherche Libre",
            query: cleanName,
            isCustom: true
        };
        HARDWARE_DB[category].metrics.forEach(m => {
            customObj[m.key] = "Voir fiche marchand";
        });
        return customObj;
    }

    function findOrCreateItem(category, queryText) {
        const clean = queryText.trim();
        if (!clean) return null;
        const lower = clean.toLowerCase();
        const items = HARDWARE_DB[category].items;

        const exact = items.find(i => i.name.toLowerCase() === lower);
        if (exact) return exact;

        const partial = items.find(i => i.name.toLowerCase().includes(lower));
        if (partial) return partial;

        return buildCustomItem(clean, category);
    }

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

    function renderComparison() {
        const catData = HARDWARE_DB[currentCategory];
        if (!selectedItemA || !selectedItemB) return;

        let rowsHtml = catData.metrics.map(metric => {
            const valA = selectedItemA[metric.key];
            const valB = selectedItemB[metric.key];
            const displayA = (typeof valA === "number" && metric.unit) ? `${valA} ${metric.unit}` : valA;
            const displayB = (typeof valB === "number" && metric.unit) ? `${valB} ${metric.unit}` : valB;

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

            const barAHtml = (metric.isBar && typeof valA === "number")
                ? `<div class="stat-bar"><div class="stat-fill ${winA ? 'winner-fill' : ''}" style="width: ${(valA / metric.max) * 100}%"></div></div>`
                : "";
            const barBHtml = (metric.isBar && typeof valB === "number")
                ? `<div class="stat-bar"><div class="stat-fill ${winB ? 'winner-fill' : ''}" style="width: ${(valB / metric.max) * 100}%"></div></div>`
                : "";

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
        const match = findOrCreateItem(currentCategory, inputA.value);
        if (match) {
            selectedItemA = match;
            renderComparison();
        }
    });

    inputB.addEventListener("input", () => {
        const match = findOrCreateItem(currentCategory, inputB.value);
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
