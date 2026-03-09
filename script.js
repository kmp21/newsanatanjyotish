document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 script.js loaded");
    
    // Load Header
    fetch("includes/header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("header").innerHTML = data;
            setActiveMenu();
        })
        .catch(err => {
            console.error("Header load failed:", err);
            // Fallback header
            document.getElementById("header").innerHTML = `
                <header class="main-header">
                    <div class="logo">
                        <img src="images/logo.png" alt="Sanatan Jyotish" style="height:55px;">
                    </div>
                    <nav class="nav-links">
                        <a href="index.html">Home</a>
                        <a href="about.html">About</a>
                        <a href="puja/puja-booking.html">Online Puja</a>
                        <a href="contact.html">Contact</a>
                    </nav>
                    <a href="https://wa.me/917309230575" class="header-cta">Chat on WhatsApp</a>
                </header>
            `;
            setActiveMenu();
        });
    
    // Load Footer
    fetch("includes/footer.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("footer").innerHTML = data;
        })
        .catch(err => {
            console.error("Footer load failed:", err);
            document.getElementById("footer").innerHTML = `
                <footer class="premium-footer">
                    <div class="footer-bottom">© 2026 Sanatan Jyotish</div>
                </footer>
            `;
        });
    
    function setActiveMenu() {
        setTimeout(() => {
            const path = window.location.pathname;
            let currentPage = "home";
            
            if (path.includes("about")) currentPage = "about";
            else if (path.includes("puja-booking") || path.includes("puja-template")) currentPage = "puja";
            else if (path.includes("contact")) currentPage = "contact";
            
            document.querySelectorAll(".nav-links a").forEach(link => {
                link.classList.remove("active");
                const href = link.getAttribute("href") || "";
                
                if (currentPage === "home" && (href.includes("index") || href === "/" || href === "")) {
                    link.classList.add("active");
                } else if (currentPage === "about" && href.includes("about")) {
                    link.classList.add("active");
                } else if (currentPage === "puja" && (href.includes("puja-booking") || href.includes("puja"))) {
                    link.classList.add("active");
                } else if (currentPage === "contact" && href.includes("contact")) {
                    link.classList.add("active");
                }
            });
        }, 100);
    }
});