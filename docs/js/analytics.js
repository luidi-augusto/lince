// Contagem de visitas pelo GoatCounter (sem cookies, não guarda IP). Só liga se o código estiver em config.js.
(function () {
    var code = window.LINCE.goatcounter;
    if (!code) {
        return;
    }

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
    document.head.appendChild(script);
})();
