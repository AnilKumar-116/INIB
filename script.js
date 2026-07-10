document.addEventListener("DOMContentLoaded", () => {
    const launchButton = document.querySelector(".launch-btn");
    const startButton = document.querySelector(".primary-btn");
    const dashboard = document.querySelector(".dashboard-preview");
    const checkboxes = document.querySelectorAll(".task input[type='checkbox']");
    const statNumbers = document.querySelectorAll(".stat-card h2");
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    function openApp() {
        window.location.href = "app.html";
    }

    launchButton.addEventListener("click", openApp);
    startButton.addEventListener("click", openApp);

    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            const task = checkbox.closest(".task");
            const taskName = task.querySelector("strong");

            taskName.style.textDecoration = checkbox.checked ? "line-through" : "none";
            taskName.style.opacity = checkbox.checked ? "0.5" : "1";
            task.style.opacity = checkbox.checked ? "0.7" : "1";

            updatePreviewStats();
        });
    });

    function updatePreviewStats() {
        const total = 24;
        const baseCompleted = 16;
        const checked = document.querySelectorAll(
            ".task input[type='checkbox']:checked"
        ).length;

        const completed = baseCompleted + checked;
        const pending = total - completed;
        const progress = Math.round((completed / total) * 100);

        statNumbers[0].textContent = total;
        statNumbers[1].textContent = completed;
        statNumbers[2].textContent = pending;
        statNumbers[3].textContent = `${progress}%`;
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuButton.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuButton.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            dashboard.classList.add("show-dashboard");
            observer.disconnect();
        }
    }, { threshold: 0.2 });

    observer.observe(dashboard);
});
