document.addEventListener("DOMContentLoaded", function () {
    let ustCizgi = document.createElement("div");
    ustCizgi.style.position = "fixed";
    ustCizgi.style.top = "0";
    ustCizgi.style.left = "0";
    ustCizgi.style.width = "0%";
    ustCizgi.style.height = "3px";
    ustCizgi.style.backgroundColor = "#b57c24";
    ustCizgi.style.zIndex = "1001";
    ustCizgi.style.transition = "width 0.6s ease, opacity 0.4s ease";
    document.body.appendChild(ustCizgi);

    setTimeout(function () {
        ustCizgi.style.width = "100%";
    }, 50);

    setTimeout(function () {
        ustCizgi.style.opacity = "0";
    }, 700);

    setTimeout(function () {
        ustCizgi.remove();
    }, 1100);

    let bildirim = document.createElement("div");
    bildirim.style.position = "fixed";
    bildirim.style.right = "20px";
    bildirim.style.bottom = "20px";
    bildirim.style.maxWidth = "320px";
    bildirim.style.padding = "12px 18px";
    bildirim.style.backgroundColor = "#1f1f1f";
    bildirim.style.color = "#ffffff";
    bildirim.style.borderLeft = "4px solid #b57c24";
    bildirim.style.borderRadius = "6px";
    bildirim.style.boxShadow = "0 6px 18px rgba(0, 0, 0, 0.35)";
    bildirim.style.fontSize = "14px";
    bildirim.style.lineHeight = "1.4";
    bildirim.style.opacity = "0";
    bildirim.style.transform = "translateY(12px)";
    bildirim.style.pointerEvents = "none";
    bildirim.style.cursor = "pointer";
    bildirim.style.zIndex = "1000";
    bildirim.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    document.body.appendChild(bildirim);

    let bildirimSayaci = null;

    function bildirimKapat() {
        bildirim.style.opacity = "0";
        bildirim.style.transform = "translateY(12px)";
        bildirim.style.pointerEvents = "none";
    }

    function bildirimGoster(mesaj) {
        bildirim.textContent = mesaj;
        bildirim.style.opacity = "1";
        bildirim.style.transform = "translateY(0)";
        bildirim.style.pointerEvents = "auto";

        clearTimeout(bildirimSayaci);
        bildirimSayaci = setTimeout(bildirimKapat, 3200);
    }

    bildirim.addEventListener("click", function () {
        clearTimeout(bildirimSayaci);
        bildirimKapat();
    });

    function ikiHane(sayi) {
        return sayi < 10 ? "0" + sayi : String(sayi);
    }

    function eskiYontemKopyala(metin, tamamlandi) {
        let gecici = document.createElement("textarea");
        gecici.value = metin;
        gecici.style.position = "fixed";
        gecici.style.opacity = "0";
        document.body.appendChild(gecici);
        gecici.select();
        let basarili = false;
        try {
            basarili = document.execCommand("copy");
        } catch (hata) {
            basarili = false;
        }
        document.body.removeChild(gecici);
        tamamlandi(basarili);
    }

    function panoyaKopyala(metin, tamamlandi) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(metin).then(function () {
                tamamlandi(true);
            }).catch(function () {
                eskiYontemKopyala(metin, tamamlandi);
            });
        } else {
            eskiYontemKopyala(metin, tamamlandi);
        }
    }

    let anaIcerik = document.querySelector("main");
    if (anaIcerik) {
        anaIcerik.style.opacity = "0";
        anaIcerik.style.transform = "translateY(14px)";
        anaIcerik.style.transition = "opacity 0.6s ease, transform 0.6s ease";

        setTimeout(function () {
            anaIcerik.style.opacity = "1";
            anaIcerik.style.transform = "";
        }, 80);
    }

    let menuLinkleri = document.querySelectorAll(".ust-menu a");
    for (let i = 0; i < menuLinkleri.length; i++) {
        menuLinkleri[i].style.transition = "transform 0.2s ease";

        menuLinkleri[i].addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.08)";
        });

        menuLinkleri[i].addEventListener("mouseleave", function () {
            this.style.transform = "";
        });
    }

    let logoAlani = document.querySelector(".logo-alani");
    if (logoAlani) {
        let simsek = logoAlani.querySelector("svg");
        let simsekTiklama = 0;
        let parlamaAktif = false;

        if (simsek) {
            simsek.style.cursor = "pointer";
            simsek.style.transition = "transform 0.25s ease, filter 0.15s ease";

            simsek.addEventListener("mouseenter", function () {
                this.style.transform = "scale(1.12) rotate(5deg)";
                this.style.filter = "drop-shadow(0 0 8px rgba(181, 124, 36, 0.6))";
            });

            simsek.addEventListener("mouseleave", function () {
                this.style.transform = "";
                this.style.filter = "";
            });

            simsek.addEventListener("click", function () {
                simsekTiklama = simsekTiklama + 1;

                if (!parlamaAktif) {
                    parlamaAktif = true;
                    simsek.style.filter = "brightness(1.8) drop-shadow(0 0 12px rgba(181, 124, 36, 0.9))";
                    setTimeout(function () {
                        simsek.style.filter = "brightness(0.9)";
                    }, 90);
                    setTimeout(function () {
                        simsek.style.filter = "brightness(1.6) drop-shadow(0 0 10px rgba(181, 124, 36, 0.8))";
                    }, 180);
                    setTimeout(function () {
                        simsek.style.filter = "";
                        parlamaAktif = false;
                    }, 320);
                }

                if (simsekTiklama % 2 === 1) {
                    bildirimGoster("Yılmaz's Elektrik: 2007'den beri enerjinize değer katıyoruz.");
                } else {
                    bildirimGoster("Projelerimizi ve iletişim bilgilerimizi üst menüden inceleyebilirsiniz.");
                }
            });
        }

        let karsilamaKutusu = document.createElement("div");
        karsilamaKutusu.style.marginTop = "18px";
        karsilamaKutusu.style.textAlign = "center";

        let selamlamaYazisi = document.createElement("p");
        selamlamaYazisi.style.fontSize = "15px";
        selamlamaYazisi.style.letterSpacing = "0.5px";
        selamlamaYazisi.style.opacity = "0.9";
        selamlamaYazisi.style.margin = "0";

        let saatBilgisi = document.createElement("p");
        saatBilgisi.style.fontSize = "13px";
        saatBilgisi.style.marginTop = "6px";
        saatBilgisi.style.opacity = "0.7";
        saatBilgisi.style.letterSpacing = "1px";

        function saatiGuncelle() {
            let simdi = new Date();
            let saat = simdi.getHours();
            let selamlama = "";

            if (saat >= 6 && saat < 12) {
                selamlama = "Günaydın, Yılmaz's Elektrik'e hoş geldiniz.";
            } else if (saat >= 12 && saat < 18) {
                selamlama = "İyi günler, Yılmaz's Elektrik'e hoş geldiniz.";
            } else if (saat >= 18 && saat < 23) {
                selamlama = "İyi akşamlar, Yılmaz's Elektrik'e hoş geldiniz.";
            } else {
                selamlama = "İyi geceler, Yılmaz's Elektrik'e hoş geldiniz.";
            }

            selamlamaYazisi.textContent = selamlama;
            saatBilgisi.textContent =
                ikiHane(simdi.getDate()) + "." +
                ikiHane(simdi.getMonth() + 1) + "." +
                simdi.getFullYear() + " - " +
                ikiHane(saat) + ":" +
                ikiHane(simdi.getMinutes()) + ":" +
                ikiHane(simdi.getSeconds());
        }

        saatiGuncelle();
        setInterval(saatiGuncelle, 1000);

        karsilamaKutusu.appendChild(selamlamaYazisi);
        karsilamaKutusu.appendChild(saatBilgisi);

        let butonGrubu = document.querySelector(".buton-grubu");
        if (butonGrubu && anaIcerik) {
            anaIcerik.insertBefore(karsilamaKutusu, butonGrubu);
        }
    }

    let menuButonlari = document.querySelectorAll(".menu-buton");
    for (let i = 0; i < menuButonlari.length; i++) {
        let buton = menuButonlari[i];
        buton.style.opacity = "0";
        buton.style.transform = "translateY(14px)";
        buton.style.transition = "opacity 0.45s ease, transform 0.25s ease";

        setTimeout(function () {
            buton.style.opacity = "1";
            buton.style.transform = "";
        }, 160 + i * 100);

        buton.addEventListener("mouseenter", function () {
            this.style.transform = "translateY(-4px)";
        });

        buton.addEventListener("mouseleave", function () {
            this.style.transform = "";
        });
    }

    let solSutun = document.querySelector(".sol-sutun");
    if (solSutun) {
        let suAnkiYil = new Date().getFullYear();
        let tecrubeYili = suAnkiYil - 2007;

        let tecrubeBilgisi = document.createElement("p");
        tecrubeBilgisi.style.marginTop = "16px";
        tecrubeBilgisi.style.fontWeight = "bold";
        tecrubeBilgisi.style.color = "#b57c24";
        tecrubeBilgisi.textContent = "2007'den bugüne 0 yıllık kurumsal tecrübe ile hizmet veriyoruz.";
        solSutun.appendChild(tecrubeBilgisi);

        if (tecrubeYili > 0) {
            let sayac = 0;
            let sayacDongusu = setInterval(function () {
                sayac = sayac + 1;
                tecrubeBilgisi.textContent = "2007'den bugüne " + sayac + " yıllık kurumsal tecrübe ile hizmet veriyoruz.";
                if (sayac >= tecrubeYili) {
                    clearInterval(sayacDongusu);
                }
            }, 55);
        }
    }

    let listeMaddeleri = document.querySelectorAll(".liste li");
    if (listeMaddeleri.length > 0) {
        let ekNotlar = [
            "Konut, ofis ve sanayi alanlarında üç kuşaktır süren saha tecrübesi.",
            "Topraklama, kaçak akım koruması ve yönetmeliklere uygun güvenli tesisat.",
            "LED dönüşüm, enerji verimliliği ve akıllı kontrol sistemleri."
        ];

        for (let i = 0; i < listeMaddeleri.length; i++) {
            let madde = listeMaddeleri[i];
            madde.style.cursor = "pointer";
            madde.style.transition = "transform 0.2s ease, color 0.2s ease, padding-left 0.2s ease";

            let detay = document.createElement("p");
            detay.textContent = ekNotlar[i] ? ekNotlar[i] : "Detaylı bilgi için iletişim sayfamızdan bize ulaşabilirsiniz.";
            detay.style.display = "none";
            detay.style.margin = "6px 0 0 0";
            detay.style.fontSize = "14px";
            detay.style.fontWeight = "normal";
            detay.style.opacity = "0.85";
            madde.appendChild(detay);

            madde.addEventListener("mouseenter", function () {
                this.style.transform = "translateX(6px)";
            });

            madde.addEventListener("mouseleave", function () {
                this.style.transform = "";
            });

            madde.addEventListener("click", function () {
                let acikMi = detay.style.display === "block";

                if (acikMi) {
                    detay.style.display = "none";
                    this.style.color = "";
                    this.style.borderLeft = "";
                    this.style.paddingLeft = "";
                } else {
                    detay.style.display = "block";
                    this.style.color = "#b57c24";
                    this.style.borderLeft = "3px solid #b57c24";
                    this.style.paddingLeft = "10px";
                }
            });
        }
    }

    let projeKartlari = document.querySelectorAll(".proje-kart");
    if (projeKartlari.length > 0) {
        let projeDetaylari = [
            {
                aciklama: "Konut ve dış mekanlar için güvenli, uzun ömürlü ve enerji tasarruflu aydınlatma tesisatı uygulaması.",
                kapsam: "Kapsam: İç/dış aydınlatma hattı, sigorta panosu ve zaman ayarlı kontrol."
            },
            {
                aciklama: "Fabrika ve üretim tesisleri için yüksek kapasiteli enerji dağıtımı ve pano montaj çalışmaları.",
                kapsam: "Kapsam: Ana dağıtım panosu, kompanzasyon ve topraklama altyapısı."
            },
            {
                aciklama: "Ofis ve iş yerleri için kesintisiz iletişim sağlayan düzenli ve standartlara uygun kablolama.",
                kapsam: "Kapsam: İnternet, data, telefon, kamera ve yangın ihbar hatları."
            }
        ];

        let modalArkaPlan = document.createElement("div");
        modalArkaPlan.style.position = "fixed";
        modalArkaPlan.style.top = "0";
        modalArkaPlan.style.left = "0";
        modalArkaPlan.style.width = "100%";
        modalArkaPlan.style.height = "100%";
        modalArkaPlan.style.backgroundColor = "rgba(0, 0, 0, 0.72)";
        modalArkaPlan.style.display = "none";
        modalArkaPlan.style.justifyContent = "center";
        modalArkaPlan.style.alignItems = "center";
        modalArkaPlan.style.padding = "20px";
        modalArkaPlan.style.boxSizing = "border-box";
        modalArkaPlan.style.opacity = "0";
        modalArkaPlan.style.transition = "opacity 0.2s ease";
        modalArkaPlan.style.zIndex = "1000";

        let modalKutu = document.createElement("div");
        modalKutu.style.backgroundColor = "#1f1f1f";
        modalKutu.style.color = "#ffffff";
        modalKutu.style.border = "1px solid #b57c24";
        modalKutu.style.borderRadius = "10px";
        modalKutu.style.padding = "20px";
        modalKutu.style.maxWidth = "480px";
        modalKutu.style.width = "100%";
        modalKutu.style.boxSizing = "border-box";
        modalKutu.style.boxShadow = "0 12px 32px rgba(0, 0, 0, 0.45)";

        let modalResim = document.createElement("img");
        modalResim.style.width = "100%";
        modalResim.style.maxHeight = "260px";
        modalResim.style.objectFit = "cover";
        modalResim.style.borderRadius = "6px";
        modalResim.style.marginBottom = "14px";
        modalResim.onerror = function () {
            modalResim.style.display = "none";
        };

        let modalBaslik = document.createElement("h3");
        modalBaslik.style.margin = "0 0 10px 0";
        modalBaslik.style.color = "#b57c24";
        modalBaslik.style.fontSize = "19px";

        let modalAciklama = document.createElement("p");
        modalAciklama.style.margin = "0 0 10px 0";
        modalAciklama.style.fontSize = "15px";
        modalAciklama.style.lineHeight = "1.5";

        let modalKapsam = document.createElement("p");
        modalKapsam.style.margin = "0 0 18px 0";
        modalKapsam.style.fontSize = "13px";
        modalKapsam.style.opacity = "0.8";

        let kapatButonu = document.createElement("button");
        kapatButonu.textContent = "Kapat";
        kapatButonu.style.backgroundColor = "#b57c24";
        kapatButonu.style.color = "#ffffff";
        kapatButonu.style.border = "none";
        kapatButonu.style.borderRadius = "5px";
        kapatButonu.style.padding = "9px 18px";
        kapatButonu.style.fontSize = "14px";
        kapatButonu.style.cursor = "pointer";

        modalKutu.appendChild(modalResim);
        modalKutu.appendChild(modalBaslik);
        modalKutu.appendChild(modalAciklama);
        modalKutu.appendChild(modalKapsam);
        modalKutu.appendChild(kapatButonu);
        modalArkaPlan.appendChild(modalKutu);
        document.body.appendChild(modalArkaPlan);

        let modalZamanlayici = null;

        function modaliAc(kart, index) {
            let baslikElemani = kart.querySelector(".proje-yazi");
            let resimElemani = kart.querySelector("img");
            let bilgi = projeDetaylari[index];

            modalBaslik.textContent = baslikElemani ? baslikElemani.textContent : "Proje";
            modalAciklama.textContent = bilgi ? bilgi.aciklama : "Bu proje hakkında detaylı bilgi almak için bize ulaşabilirsiniz.";
            modalKapsam.textContent = bilgi ? bilgi.kapsam : "";

            if (resimElemani) {
                modalResim.style.display = "block";
                modalResim.src = resimElemani.getAttribute("src");
                modalResim.alt = resimElemani.alt;
            } else {
                modalResim.style.display = "none";
            }

            clearTimeout(modalZamanlayici);
            modalArkaPlan.style.display = "flex";
            setTimeout(function () {
                modalArkaPlan.style.opacity = "1";
            }, 15);
        }

        function modaliKapat() {
            modalArkaPlan.style.opacity = "0";
            clearTimeout(modalZamanlayici);
            modalZamanlayici = setTimeout(function () {
                modalArkaPlan.style.display = "none";
            }, 200);
        }

        kapatButonu.addEventListener("click", modaliKapat);

        modalArkaPlan.addEventListener("click", function (event) {
            if (event.target === modalArkaPlan) {
                modaliKapat();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && modalArkaPlan.style.display === "flex") {
                modaliKapat();
            }
        });

        for (let i = 0; i < projeKartlari.length; i++) {
            let kart = projeKartlari[i];
            kart.style.cursor = "pointer";
            kart.style.opacity = "0";
            kart.style.transform = "translateY(16px)";
            kart.style.transition = "opacity 0.5s ease, transform 0.3s ease";

            setTimeout(function () {
                kart.style.opacity = "1";
                kart.style.transform = "";
            }, 150 + i * 120);

            kart.addEventListener("mouseenter", function () {
                this.style.transform = "scale(1.04)";
            });

            kart.addEventListener("mouseleave", function () {
                this.style.transform = "";
            });

            kart.addEventListener("click", function () {
                modaliAc(kart, i);
            });
        }
    }

    let iletisimBilgileri = document.querySelectorAll(".iletisim-bilgi");
    for (let i = 0; i < iletisimBilgileri.length; i++) {
        let bilgiSatiri = iletisimBilgileri[i];
        let orijinalMetin = bilgiSatiri.textContent.trim();
        let geriDonusSayaci = null;

        bilgiSatiri.style.cursor = "pointer";
        bilgiSatiri.title = "Kopyalamak için tıklayın";
        bilgiSatiri.style.transition = "transform 0.2s ease, color 0.2s ease";

        bilgiSatiri.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.05)";
            this.style.color = "#b57c24";
        });

        bilgiSatiri.addEventListener("mouseleave", function () {
            this.style.transform = "";
            this.style.color = "";
        });

        bilgiSatiri.addEventListener("click", function () {
            let tur = orijinalMetin.indexOf("@") !== -1 ? "E-posta adresi" : "Telefon numarası";

            panoyaKopyala(orijinalMetin, function (basarili) {
                if (basarili) {
                    bilgiSatiri.textContent = orijinalMetin + " (Kopyalandı)";
                    bildirimGoster(tur + " kopyalandı: " + orijinalMetin);
                    clearTimeout(geriDonusSayaci);
                    geriDonusSayaci = setTimeout(function () {
                        bilgiSatiri.textContent = orijinalMetin;
                    }, 1500);
                } else {
                    bildirimGoster(tur + ": " + orijinalMetin);
                }
            });
        });
    }

    let sosyalOgeler = document.querySelectorAll(".sosyal-oge");
    for (let i = 0; i < sosyalOgeler.length; i++) {
        let oge = sosyalOgeler[i];
        oge.style.opacity = "0";
        oge.style.transform = "translateY(14px)";
        oge.style.transition = "opacity 0.45s ease, transform 0.25s ease";

        setTimeout(function () {
            oge.style.opacity = "1";
            oge.style.transform = "";
        }, 160 + i * 110);

        oge.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.08)";
        });

        oge.addEventListener("mouseleave", function () {
            this.style.transform = "";
        });

        oge.addEventListener("click", function (event) {
            event.preventDefault();

            let ikon = this.querySelector(".sosyal-ikon");
            let kullaniciAdiElemani = this.querySelector(".kullanici-adi");
            let kullaniciAdi = kullaniciAdiElemani ? kullaniciAdiElemani.textContent : "@YılmazElektrik";
            let platform = "Sosyal medya";

            if (ikon) {
                if (ikon.classList.contains("instagram")) {
                    platform = "Instagram";
                } else if (ikon.classList.contains("twitter")) {
                    platform = "X (Twitter)";
                } else if (ikon.classList.contains("youtube")) {
                    platform = "YouTube";
                }
            }

            bildirimGoster(platform + " hesabımız: " + kullaniciAdi + " — Yakında aktif.");
        });
    }
});