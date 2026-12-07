document.addEventListener("DOMContentLoaded", () => {
  const navbarContainer = document.getElementById("app-navbar");
  if (!navbarContainer) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const menus = [
    { label: "Home", href: "index.html" },
    { label: "Profil", href: "profil.html" },
    { label: "Harga", href: "harga.html" },
    { label: "Jadwal", href: "jadwal.html" },
    { label: "Background", href: "background.html" },
    { label: "Kontak", href: "kontak.html" }
  ];

  const menuItemsHTML = menus
    .map((item) => {
      const isActive = currentPage === item.href ? "active" : "";
      return `<li><a href="${item.href}" class="${isActive}">${item.label}</a></li>`;
    })
    .join("");

  navbarContainer.innerHTML = `
    <nav class="ninodi-navbar">
      <div class="nav-container">
        <a href="index.html" class="ninodi-brand">
          <img src="assets/img/logo.jpg" alt="NiNoDi Studio">
          <span>NiNoDi Studio</span>
        </a>

        <ul class="ninodi-menu" id="ninodiMenu">
          ${menuItemsHTML}
        </ul>

        <div class="ninodi-actions">
          <div class="user-bar" id="userBar"></div>
          <a href="booking.html" class="btn-booking">Booking</a>
          <button class="nav-toggle" id="navToggle" aria-label="Menu">&#9776;</button>
        </div>
      </div>
    </nav>
  `;

  const toggleBtn = document.getElementById("navToggle");
  const menuList = document.getElementById("ninodiMenu");
  toggleBtn?.addEventListener("click", () => {
    menuList.classList.toggle("open");
  });
});
