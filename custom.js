document.addEventListener("DOMContentLoaded", function () {
    console.log("Sistem Perbaikan Fitur Aktif!");

    // 1. Membuat element Form Login Pop-up secara otomatis
    const modalHTML = `
        <div id="loginModalArizona" class="modal-arizona">
            <div class="modal-content-arizona">
                <span class="close-arizona">&times;</span>
                <h3 style="margin-bottom:20px; color:#144d43; font-family:sans-serif;">Member Login 🍃</h3>
                <form id="formLoginAktif">
                    <input type="text" placeholder="Username / Email" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #d0f2e9; border-radius:8px;" required>
                    <input type="password" placeholder="Password" style="width:100%; padding:12px; margin-bottom:15px; border:1px solid #d0f2e9; border-radius:8px;" required>
                    <button type="submit" style="background:#ff8da1; color:white; border:none; padding:12px; border-radius:20px; width:100%; font-weight:bold; cursor:pointer;">MASUK</button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById("loginModalArizona");
    const closeBtn = document.querySelector(".close-arizona");
    const formLogin = document.getElementById("formLoginAktif");
    const btnLogin = document.querySelector(".buy"); 

    // Fungsi klik tombol Login biar ga kaku lagi
    if (btnLogin && modal) {
        btnLogin.addEventListener("click", function (e) {
            e.preventDefault(); 
            modal.style.display = "block";
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });
    }

    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    if (formLogin) {
        formLogin.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("🌸 Login Berhasil! Selamat Datang Kembali. 🍃");
            modal.style.display = "none";
            formLogin.reset();
        });
    }

    // 2. FIX MENU ABOUT & BLOG: Biar ga mental ke halaman error hitam (File Not Found)
    const menuLinks = document.querySelectorAll(".menu-area-main li a");
    menuLinks.forEach(function (link) {
        const hrefValue = link.getAttribute("href");

        if (hrefValue && (hrefValue.includes("about.html") || hrefValue.includes("blog.html"))) {
            link.addEventListener("click", function (e) {
                e.preventDefault(); // Menghentikan aksi pindah halaman kosong
                
                // Dialihkan melakukan scroll halus ke section terdekat di halaman utama
                const targetSection = document.querySelector(".service") || document.querySelector(".whychoose");
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: "smooth" });
                }
            });
        }
    });
});