// Botões "Baixar": apontam para o instalador do último Release do GitHub (e mostram a versão e o tamanho).
// Se não houver Release ainda, mostram "Em breve"; se o GitHub não responder, levam para a página de Releases.
(function () {
    var config = window.LINCE;
    var releasesPage = "https://github.com/" + config.repo + "/releases/latest";
    var release = null;
    var state = "loading";

    function render() {
        var i18n = window.LinceI18n;
        var buttons = document.querySelectorAll("[data-download]");
        var notes = document.querySelectorAll("[data-download-note]");
        for (var index = 0; index < buttons.length; index++) {
            var button = buttons[index];
            var label = button.querySelector("span");
            if (state === "ready") {
                button.href = release.url;
                label.textContent = i18n.format("download.version", release.version);
            } else if (state === "none") {
                button.removeAttribute("href");
                button.setAttribute("aria-disabled", "true");
                label.textContent = i18n.text("download.soon");
            } else {
                button.href = releasesPage;
                label.textContent = i18n.text("hero.download");
            }
        }

        for (var position = 0; position < notes.length; position++) {
            var note = notes[position];
            if (state === "ready") {
                note.textContent = i18n.text("hero.meta") + " · " + i18n.format("download.size", release.sizeMB);
            } else if (state === "none") {
                note.textContent = i18n.text("download.soonNote");
            } else {
                note.textContent = i18n.text("hero.meta");
            }
        }
    }

    function findInstaller(data) {
        var assets = data.assets;
        if (!assets) {
            return null;
        }

        for (var index = 0; index < assets.length; index++) {
            if (/^Lince-Setup.*\.exe$/i.test(assets[index].name)) {
                return assets[index];
            }
        }

        return null;
    }

    function load() {
        fetch("https://api.github.com/repos/" + config.repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
            .then(function (response) {
                if (response.status === 404) {
                    state = "none";
                    return null;
                }

                if (!response.ok) {
                    throw new Error("GitHub respondeu " + response.status);
                }

                return response.json();
            })
            .then(function (data) {
                if (!data) {
                    render();
                    return;
                }

                var installer = findInstaller(data);
                if (!installer) {
                    state = "fallback";
                    console.warn("Lince: o último Release não tem o instalador anexado");
                    render();
                    return;
                }

                var version = data.tag_name.replace(/^v/i, "");
                var sizeMB = (installer.size / 1048576).toFixed(1);
                if (window.LinceI18n.current() === "pt" || window.LinceI18n.current() === "es") {
                    sizeMB = sizeMB.replace(".", ",");
                }

                release = { url: installer.browser_download_url, version: version, sizeMB: sizeMB };
                state = "ready";
                render();
            })
            .catch(function (error) {
                // sem resposta do GitHub: o botão leva para a página de Releases
                console.warn("Lince: não deu para consultar o último Release", error);
                state = "fallback";
                render();
            });
    }

    // Rodapé: ano, link de todas as versões e e-mail de contato (se configurado)
    function setupFooter() {
        var years = document.querySelectorAll("[data-year]");
        for (var index = 0; index < years.length; index++) {
            years[index].textContent = String(new Date().getFullYear());
        }

        var releases = document.querySelectorAll("[data-releases]");
        for (var position = 0; position < releases.length; position++) {
            releases[position].href = "https://github.com/" + config.repo + "/releases";
        }

        var mail = config.contact;
        if (!mail) {
            return;
        }

        var blocks = document.querySelectorAll("[data-contact]");
        for (var block = 0; block < blocks.length; block++) {
            blocks[block].hidden = false;
        }

        var links = document.querySelectorAll("[data-contact-mail]");
        for (var link = 0; link < links.length; link++) {
            links[link].href = "mailto:" + mail;
            links[link].textContent = mail;
        }
    }

    document.addEventListener("lince-lang", render);
    document.addEventListener("DOMContentLoaded", function () {
        setupFooter();
        render();
        load();
        var buttons = document.querySelectorAll("[data-download]");
        for (var index = 0; index < buttons.length; index++) {
            buttons[index].addEventListener("click", function () {
                // conta o clique no GoatCounter (se estiver ligado), sem nenhum dado pessoal
                if (window.goatcounter && window.goatcounter.count) {
                    window.goatcounter.count({ path: "clique-baixar", title: "Clique em Baixar", event: true });
                }
            });
        }
    });
})();
