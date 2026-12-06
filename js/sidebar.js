document.addEventListener("DOMContentLoaded", function () {

    const sidebarHTML = `
        <aside class="sidebar">

            <div class="sidebar-header">
                <h2>OpenWaRM</h2>
                <p>Open source toolkit and data visualization for water resources management.</p>
            </div>

            <nav class="sidebar-nav">

                <a href="/index.html" class="nav-link">
                    <span>⌂</span> Konservasi Kalimalang
                </a>

                <div class="nav-section">
                    <button class="nav-toggle">
                        Permasalahan
                        <span class="arrow">▾</span>
                    </button>

                    <div class="nav-submenu">
                        <a href="/conservation/bangunan_liar.html">
                            Bangunan Liar
                        </a>
                        <a href="/conservation/jamban_liar.html">
                            Jamban Liar
                        </a>
                        <a href="/conservation/eceng-gondok.html">
                            Eceng Gondok
                        </a>
                    </div>
                </div>

                <div class="nav-section">
                    <button class="nav-toggle">
                        Aktivitas Konservasi
                        <span class="arrow">▾</span>
                    </button>

                    <div class="nav-submenu">
                        <a href="/conservation/rehabilitasi-sempadan.html">
                            Rehabilitasi Sempadan/Tanggul
                        </a>
                        <a href="/conservation/bersih-sungai.html">
                            Bersih sungai
                        </a>
                        <a href="/conservation/program-pemberdayaan-masyarakat.html">
                            Program pemberdayaan masyarakat
                        </a>
                    </div>
                </div>

                <div class="nav-section">
                    <button class="nav-toggle">
                        Kualitas Air
                        <span class="arrow">▾</span>
                    </button>

                    <div class="nav-submenu">
                        <a href="/water-quality/dissolved-oxygen.html">
                            Dissolved Oxygen
                        </a>
                        <a href="/water-quality/bod.html">BOD</a>
                        <a href="/water-quality/cod.html">COD</a>
                        <a href="/water-quality/tss.html">TSS</a>
                    </div>
                </div>

                <div class="nav-section">
                    <button class="nav-toggle">
                        Kolaborasi Pentahelix
                        <span class="arrow">▾</span>
                    </button>

                    <div class="nav-submenu">
                        <a href="/stakeholders/pemerintah.html">
                            Lembaga Pemerintahan
                        </a>
                        <a href="/stakeholders/komunitas.html">
                            Komunitas Masyarakat & NGO
                        </a>
                        <a href="/stakeholders/akademisi-institusi-pendidikan.html">
                            Akademisi dan Institusi Pendidikan
                        </a>
                        <a href="/stakeholders/korporasi.html">
                            Korporasi dan Dunia Usaha
                        </a>
                        <a href="/stakeholders/media.html">
                            Media
                        </a>
                    </div>
                </div>

                <div class="nav-section">
                    <button class="nav-toggle">
                        Pembelajaran
                        <span class="arrow">▾</span>
                    </button>

                    <div class="nav-submenu">
                        <a href="/data/dokumen.html">
                            Dokumen
                        </a>
                        <a href="/data/data.html">
                            Data
                        </a>
                    </div>
                </div>

                <div class="nav-section">
                    <a href="/kalimalang-shop.html" class="nav-link">
                        Kalimalang Shop
                    </a>
                </div>

                <div class="nav-section">
                    <a href="/donasi.html" class="nav-link">
                        Donasi
                    </a>
                </div>

                <div class="nav-section">
                    <a href="/disklaimer.html" class="nav-link">
                        Disklaimer
                    </a>
                </div>

            </nav>
        </aside>
    `;

    document.getElementById("sidebar-container")
        .innerHTML = sidebarHTML;

    document.querySelectorAll(".nav-toggle").forEach(button => {
        button.addEventListener("click", function () {
            this.parentElement.classList.toggle("open");
        });
    });

});
