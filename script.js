// =====================================
// OPENING CURTAIN
// =====================================
window.addEventListener("load", () => {
    const curtain = document.getElementById("curtain");

    if (curtain) {
        // Hapus overlay setelah animasi tirai selesai.
        window.setTimeout(() => {
            curtain.remove();
        }, 2050);
    }
});

// =====================================
// ROBOT CURSOR
// =====================================
(() => {
    const robot = document.getElementById("robotCursor");

    // Hindari error jika elemen robot tidak ditemukan.
    if (!robot) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let hasPointerMoved = false;

    function updatePointer(event) {
        targetX = event.clientX;
        targetY = event.clientY;
        hasPointerMoved = true;
        robot.classList.add("visible");
    }

    // clientX/clientY dan position: fixed menjaga robot mengikuti
    // posisi kursor di layar meskipun halaman sedang di-scroll.
    document.addEventListener("pointermove", updatePointer, { passive: true });

    function animateRobot() {
        if (hasPointerMoved) {
            currentX += (targetX - currentX) * 0.16;
            currentY += (targetY - currentY) * 0.16;

            robot.style.left = `${currentX}px`;
            robot.style.top = `${currentY}px`;
        }

        requestAnimationFrame(animateRobot);
    }

    animateRobot();
})();

// =====================================
// BACK BUTTON
// =====================================
(() => {
    const backButton = document.getElementById("backButton");

    if (!backButton) return;

    backButton.addEventListener("click", () => {
        // Kembali ke halaman sebelumnya pada riwayat browser.
        if (window.history.length > 1) {
            window.history.back();
        } else if (document.referrer) {
            window.location.href = document.referrer;
        } else {
            // Jika website dibuka langsung tanpa riwayat sebelumnya.
            window.location.hash = "home";
        }
    });
})();
