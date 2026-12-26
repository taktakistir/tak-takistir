document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Mesajınız için teşekkür ederiz!");
            form.reset();
        });
    }
});document.querySelectorAll(".kategori button").forEach(buton => {
    buton.addEventListener("click", function() {
        let urun = this.parentElement.querySelector("h3").textContent;
        let fiyat = this.parentElement.querySelector("p").textContent;

        let sepet = JSON.parse(localStorage.getItem("sepet")) || [];

        sepet.push({
            urun: urun,
            fiyat: fiyat
        });

        localStorage.setItem("sepet", JSON.stringify(sepet));

        alert(urun + " sepete eklendi!");
    });
});function sepetiGoster() {
    let sepet = JSON.parse(localStorage.getItem("sepet")) || [];
    let alan = document.getElementById("sepet-urunleri");
    let toplam = document.getElementById("toplam");

    if (!alan) return;

    alan.innerHTML = "";
    let tutar = 0;

    sepet.forEach(urun => {
        alan.innerHTML += `
            <div class="kategori">
                <h3>${urun.urun}</h3>
                <p>${urun.fiyat}</p>
            </div>
        `;
        tutar += parseFloat(urun.fiyat);
    });

    toplam.textContent = "Toplam: " + tutar + " TL";
}

function sepetiTemizle() {
    localStorage.removeItem("sepet");
    sepetiGoster();
}

sepetiGoster();