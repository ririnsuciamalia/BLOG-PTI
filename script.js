function tambahTulisan() {
    const header = document.querySelector("header");
    const judul = document.querySelector("header h1");

    if (!header || !judul) {
        console.log("Header atau judul tidak ditemukan");
        return;
    }

    const label = document.createElement("p");
    label.textContent = "WELCOME TO MY BLOG";

    label.style.fontSize = "13px";
    label.style.letterSpacing = "3px";
    label.style.marginBottom = "12px";
    label.style.color = "#e1eadc";

    const deskripsi = document.createElement("p");
    deskripsi.textContent =
        "Belajar, mengenal, dan memahami Zotero, Pengguna Antar Muka (User Interface), Spam, Hoax dalam bidang teknologi informasi.";

    deskripsi.style.fontSize = "15px";
    deskripsi.style.color = "#edf5e9";
    deskripsi.style.marginTop = "15px";

    judul.before(label);
    judul.after(deskripsi);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", tambahTulisan);
} else {
    tambahTulisan();
}




