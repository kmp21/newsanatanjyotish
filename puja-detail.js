// ===== puja-detail.js - SIMPLIFIED & RELIABLE =====
document.addEventListener("DOMContentLoaded", function() {
    console.log("🚀 puja-detail.js starting...");
    
    // Get puja key from URL
    const urlParams = new URLSearchParams(window.location.search);
    const pujaKey = urlParams.get("puja");
    
    console.log("🔍 Puja Key:", pujaKey);
    
    // Check if PUJAS exists - if not, wait for emergency fallback
    if (typeof PUJAS === "undefined") {
        console.warn("⚠️ PUJAS not loaded yet, waiting...");
        
        // Try again after 1 second
        setTimeout(function() {
            if (typeof PUJAS !== "undefined") {
                console.log("✅ PUJAS loaded after delay");
                initPujaPage();
            } else {
                console.error("❌ PUJAS still not loaded!");
                document.getElementById("puja-title").innerText = "Error Loading Data";
                document.getElementById("puja-description").innerText = "Please refresh the page or try again later.";
                if (puja.extraDescription) {
                    document.getElementById("puja-extra-description").innerHTML = puja.extraDescription;
                }
            }
        }, 1000);
        return;
    }
    
    // Initialize page
    initPujaPage();
    
    function initPujaPage() {
        console.log("📝 Initializing puja page for:", pujaKey);
        
        if (!pujaKey || !PUJAS[pujaKey]) {
            console.error("❌ Puja not found:", pujaKey);
            document.getElementById("puja-title").innerText = "Puja Not Found";
            document.getElementById("puja-description").innerText = "The requested puja could not be found.";
            if (puja.extraDescription) {
                document.getElementById("puja-extra-description").innerHTML = puja.extraDescription;
            }
            return;
        }
        
        const puja = PUJAS[pujaKey];
        console.log("✅ Loaded:", puja.name);
        
        // 1. BASIC INFO
        document.title = puja.name + " | Sanatan Jyotish";
        document.getElementById("puja-title").innerText = puja.name;
        document.getElementById("puja-description").innerText = puja.description;
        if (puja.extraDescription) {
            document.getElementById("puja-extra-description").innerHTML = puja.extraDescription;
        }
        
        // 2. IMAGE
        const pujaImage = document.getElementById("puja-image");
        if (pujaImage) {
            pujaImage.src = puja.image;
            pujaImage.style.display = "block";
            pujaImage.onerror = function() {
                this.src = "https://via.placeholder.com/800x400/9B1C1C/fff?text=" + encodeURIComponent(puja.name);
            };
        }
        
        // 3. PARTICIPATION OPTIONS
        const partBox = document.getElementById("participation-options");
        if (partBox && puja.participation) {
            partBox.innerHTML = "";
            puja.participation.forEach((opt, i) => {
                partBox.innerHTML += `
                    <div class="option-card">
                        <input type="radio" name="participation" value="${opt.price}" id="part${i}" ${i===0 ? 'checked' : ''}>
                        <label for="part${i}">
                            <strong>${opt.label}</strong>
                            <span class="option-price">₹${opt.price}</span>
                            <span class="option-desc">${opt.desc || ''}</span>
                        </label>
                    </div>
                `;
            });
        }
        
        // 4. SAMAGRI OPTIONS
        const samagriBox = document.getElementById("samagri-container");
        if (samagriBox && puja.samagri) {
            samagriBox.innerHTML = "";
            puja.samagri.forEach((item, i) => {
                samagriBox.innerHTML += `
                    <div class="samagri-card">
                        <div class="samagri-info">
                            <h4>${item.name}</h4>
                            <p class="samagri-price">₹${item.price}</p>
                            <p class="samagri-desc">${item.desc || ''}</p>
                        </div>
                        <button class="add-btn" data-price="${item.price}">+ Add</button>
                    </div>
                `;
            });
        }
        
        // 5. BENEFITS
        const benefitsMap = {
            "Shiv-Bahupatraarchan": [
                "🕉️ Freedom from Trisharap (Dev, Rishi, Pitru curse)",
                "✨ Removal of Tridosh (Grah, Kul, Sarp dosh)",
                "🏠 Attain happy, prosperous and worry-free life",
                "🔱 Blessings of Lord Shiva for protection"
            ],
            "rati-kamdev": [
                "💖 Attract love and harmony in relationships",
                "💍 Remove obstacles in marriage",
                "🤝 Strengthen bond between couples",
                "🔥 Bring passion and romance"
            ],
            "shani-shanti": [
                "🪐 Reduce planetary obstacles",
                "⚖️ Bring stability in life",
                "⛰️ Remove Shani dosha",
                "🛡️ Protection from accidents and delays"
            ]
        };
        
        const benefitsList = document.getElementById("benefits-list");
        if (benefitsList && benefitsMap[pujaKey]) {
            benefitsList.innerHTML = benefitsMap[pujaKey].map(b => `<li>${b}</li>`).join('');
        }
        
        // 6. PROCEDURE
        const procedureMap = {
            "Shiv-Bahupatraarchan": [
                "Ganesh Puja for obstacle removal",
                "Kalash Sthapana",
                "Shiv Abhishek with Panchamrit",
                "Bahupatraarchan (leaf offerings)",
                "Maha Mrityunjaya Jaap (108 times)",
                "Purnahuti & Aarti"
            ],
            "rati-kamdev": [
                "Ganesh Puja",
                "Rati-Kamdev invocation",
                "Shodashopachara puja",
                "Mantra jaap (1008 times)",
                "Pushpaanjali",
                "Aarti & Prasad"
            ],
            "shani-shanti": [
                "Shani Stuti",
                "Tailabhishekam (oil bath)",
                "Shani mantra jaap",
                "Shani Yantra puja",
                "Navgrah homa",
                "Aarti & Prasad"
            ]
        };
        
        const procedureContent = document.getElementById("procedure-content");
        if (procedureContent && procedureMap[pujaKey]) {
            let html = `<p><strong>Duration:</strong> ${pujaKey === 'Shiv-Bahupatraarchan' ? '3-4 hours' : pujaKey === 'rati-kamdev' ? '2-3 hours' : '2 hours'}</p>`;
            html += `<p><strong>Procedure Steps:</strong></p><ol>`;
            procedureMap[pujaKey].forEach(step => html += `<li>${step}</li>`);
            html += `</ol>`;
            procedureContent.innerHTML = html;
        }
        
        // 7. PRICE CALCULATION
        let total = puja.participation ? puja.participation[0].price : 0;
        
        function updateTotal() {
            document.getElementById("total-amount").innerText = total;
            const payBtn = document.getElementById("pay-btn");
            const name = document.getElementById("name")?.value || "";
            const whatsapp = document.getElementById("whatsapp")?.value || "";
            
            if (payBtn) {
                if (total > 0 && name && whatsapp.length >= 10) {
                    payBtn.disabled = false;
                    payBtn.innerHTML = `<i class="fas fa-lock"></i> Pay ₹${total}`;
                } else {
                    payBtn.disabled = true;
                    payBtn.innerHTML = `<i class="fas fa-lock"></i> Proceed to Payment`;
                }
            }
        }
        
        // Event listeners
        document.addEventListener("change", function(e) {
            if (e.target.name === "participation") {
                total = parseInt(e.target.value);
                document.querySelectorAll(".samagri-card.active").forEach(card => {
                    const btn = card.querySelector(".add-btn");
                    total += parseInt(btn.dataset.price);
                });
                updateTotal();
            }
        });
        
        document.querySelectorAll(".add-btn").forEach(btn => {
            btn.addEventListener("click", function() {
                const card = this.parentElement;
                const price = parseInt(this.dataset.price);
                
                if (card.classList.contains("active")) {
                    card.classList.remove("active");
                    this.textContent = "+ Add";
                    this.style.background = "#f04e23";
                    total -= price;
                } else {
                    card.classList.add("active");
                    this.textContent = "✓ Added";
                    this.style.background = "#2e7d32";
                    total += price;
                }
                updateTotal();
            });
        });
        
        document.getElementById("name")?.addEventListener("input", updateTotal);
        document.getElementById("whatsapp")?.addEventListener("input", updateTotal);
        
        // Initial update
        updateTotal();
        
        console.log("✅ Puja page initialized successfully!");
    }
});