// Painel do Lince: junta os downloads do GitHub (agora) com o histórico diário (data/downloads.json,
// anotado todo dia pela tarefa .github/workflows/contar-downloads.yml) e as visitas do GoatCounter.
(function () {
    var config = window.LINCE;
    var numberFormat = new Intl.NumberFormat("pt-BR");
    var dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
    var shortDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });

    function byId(id) {
        return document.getElementById(id);
    }

    function escapeHtml(text) {
        return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function dayKey(date) {
        return date.toISOString().slice(0, 10);
    }

    function installerDownloads(release) {
        var count = 0;
        var assets = release.assets;
        if (!assets) {
            return 0;
        }

        for (var index = 0; index < assets.length; index++) {
            if (/\.exe$/i.test(assets[index].name)) {
                count += assets[index].download_count;
            }
        }

        return count;
    }

    // Downloads de cada dia = diferença entre o total anotado num dia e no dia anterior.
    function dailyFromHistory(history) {
        var days = [];
        for (var index = 1; index < history.length; index++) {
            var difference = history[index].total - history[index - 1].total;
            if (difference < 0) {
                // um Release apagado faz o total cair: conta o dia como zero
                difference = 0;
            }

            days.push({ date: history[index].date, count: difference });
        }

        return days;
    }

    // Total de downloads desde N dias atrás (null se o histórico ainda não chega lá).
    function sinceDaysAgo(history, total, daysAgo) {
        var limit = new Date();
        limit.setUTCDate(limit.getUTCDate() - daysAgo);
        var limitKey = dayKey(limit);
        var base = null;
        for (var index = 0; index < history.length; index++) {
            if (history[index].date <= limitKey) {
                base = history[index].total;
            }
        }

        if (base === null) {
            return null;
        }

        return total - base;
    }

    function last30Days(daily) {
        var map = {};
        for (var index = 0; index < daily.length; index++) {
            map[daily[index].date] = daily[index].count;
        }

        var result = [];
        var day = new Date();
        day.setUTCDate(day.getUTCDate() - 29);
        for (var step = 0; step < 30; step++) {
            var key = dayKey(day);
            var count = null;
            if (map.hasOwnProperty(key)) {
                count = map[key];
            }

            result.push({ date: key, count: count });
            day.setUTCDate(day.getUTCDate() + 1);
        }

        return result;
    }

    function niceMax(value) {
        if (value <= 4) {
            return 4;
        }

        var power = Math.pow(10, Math.floor(Math.log10(value)));
        var steps = [1, 2, 2.5, 5, 10];
        for (var index = 0; index < steps.length; index++) {
            if (steps[index] * power >= value) {
                return steps[index] * power;
            }
        }

        return 10 * power;
    }

    // destaca a barra sob o mouse (null tira o destaque)
    function setActive(holder, index) {
        var bars = holder.querySelectorAll(".bar");
        for (var position = 0; position < bars.length; position++) {
            if (bars[position].getAttribute("data-bar") === index) {
                bars[position].classList.add("active");
            } else {
                bars[position].classList.remove("active");
            }
        }
    }

    function drawChart(days) {
        var holder = byId("chart");
        var known = days.filter(function (day) {
            return day.count !== null;
        });
        if (known.length === 0) {
            holder.innerHTML = '<p class="empty">Ainda não há histórico diário. A tarefa automática anota os números uma vez por dia; o gráfico aparece a partir do segundo dia.</p>';
            return;
        }

        var width = Math.max(320, Math.round(holder.clientWidth));
        var height = 260;
        var left = 40;
        var bottom = 26;
        var top = 10;
        var plotHeight = height - bottom - top;
        var maxValue = niceMax(Math.max.apply(null, known.map(function (day) {
            return day.count;
        })));
        var slot = (width - left) / days.length;
        var barWidth = Math.max(4, slot - 6);
        var parts = ['<svg viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="Downloads por dia nos últimos 30 dias">'];
        for (var tick = 0; tick <= 4; tick++) {
            var tickValue = maxValue * tick / 4;
            var tickY = top + plotHeight - plotHeight * tick / 4;
            parts.push('<line class="grid-line" x1="' + left + '" x2="' + width + '" y1="' + tickY + '" y2="' + tickY + '"/>');
            parts.push('<text class="axis-text" x="' + (left - 8) + '" y="' + (tickY + 4) + '" text-anchor="end">' + numberFormat.format(tickValue) + "</text>");
        }

        parts.push('<line class="base-line" x1="' + left + '" x2="' + width + '" y1="' + (top + plotHeight) + '" y2="' + (top + plotHeight) + '"/>');
        for (var index = 0; index < days.length; index++) {
            var day = days[index];
            var x = left + index * slot + (slot - barWidth) / 2;
            if (day.count !== null && day.count > 0) {
                var barHeight = Math.max(2, plotHeight * day.count / maxValue);
                var y = top + plotHeight - barHeight;
                var radius = Math.min(4, barWidth / 2, barHeight);
                // barra com as pontas de cima arredondadas, apoiada na linha de base
                parts.push('<path class="bar" data-bar="' + index + '" d="M' + x + "," + (top + plotHeight) + " V" + (y + radius) + " Q" + x + "," + y + " " + (x + radius) + "," + y +
                    " H" + (x + barWidth - radius) + " Q" + (x + barWidth) + "," + y + " " + (x + barWidth) + "," + (y + radius) + " V" + (top + plotHeight) + ' Z"/>');
            }

            if (index % 5 === 4 || index === days.length - 1) {
                parts.push('<text class="axis-text" x="' + (x + barWidth / 2) + '" y="' + (height - 6) + '" text-anchor="middle">' + shortDate.format(new Date(day.date + "T12:00:00Z")) + "</text>");
            }

            parts.push('<rect class="hit" data-index="' + index + '" x="' + (left + index * slot) + '" y="' + top + '" width="' + slot + '" height="' + plotHeight + '"/>');
        }

        parts.push("</svg>");
        holder.innerHTML = parts.join("") + '<div class="tooltip" id="tooltip"></div>';
        var tooltip = byId("tooltip");
        var hits = holder.querySelectorAll(".hit");
        for (var position = 0; position < hits.length; position++) {
            hits[position].addEventListener("mousemove", function (event) {
                var day = days[Number(this.getAttribute("data-index"))];
                var value = "sem dado";
                if (day.count !== null) {
                    value = numberFormat.format(day.count) + " download(s)";
                }

                var box = holder.getBoundingClientRect();
                tooltip.innerHTML = dateFormat.format(new Date(day.date + "T12:00:00Z")) + "<br><strong>" + value + "</strong>";
                tooltip.style.left = (event.clientX - box.left) + "px";
                tooltip.style.top = (event.clientY - box.top) + "px";
                tooltip.style.display = "block";
                setActive(holder, this.getAttribute("data-index"));
            });
            hits[position].addEventListener("mouseleave", function () {
                tooltip.style.display = "none";
                setActive(holder, null);
            });
        }
    }

    function drawDailyTable(days) {
        var rows = ['<table class="data"><thead><tr><th>Dia</th><th class="number">Downloads</th></tr></thead><tbody>'];
        for (var index = days.length - 1; index >= 0; index--) {
            var count = "—";
            if (days[index].count !== null) {
                count = numberFormat.format(days[index].count);
            }

            rows.push("<tr><td>" + dateFormat.format(new Date(days[index].date + "T12:00:00Z")) + '</td><td class="number">' + count + "</td></tr>");
        }

        rows.push("</tbody></table>");
        byId("daily-table").innerHTML = rows.join("");
    }

    function drawVersions(releases) {
        if (releases.length === 0) {
            byId("versions").innerHTML = '<p class="empty">Nenhum Release publicado ainda. Publique o instalador em github.com/' + escapeHtml(config.repo) + '/releases para começar a contar.</p>';
            return;
        }

        var largest = 1;
        for (var position = 0; position < releases.length; position++) {
            largest = Math.max(largest, installerDownloads(releases[position]));
        }

        var rows = [];
        for (var index = 0; index < releases.length; index++) {
            var release = releases[index];
            var count = installerDownloads(release);
            var width = (100 * count / largest).toFixed(1);
            rows.push('<div class="version-row"><div class="name">' + escapeHtml(release.tag_name) +
                '<span class="date">' + dateFormat.format(new Date(release.published_at)) + "</span></div>" +
                '<div class="track"><div class="fill" style="width: ' + width + '%"></div></div>' +
                '<div class="count">' + numberFormat.format(count) + "</div></div>");
        }

        byId("versions").innerHTML = rows.join("");
    }

    function showPeriod(id, value) {
        if (value === null) {
            byId(id).textContent = "—";
            byId(id + "-note").textContent = "histórico ainda curto";
        } else {
            byId(id).textContent = numberFormat.format(value);
        }
    }

    function loadVisits() {
        var help = byId("visits-help");
        if (!config.goatcounter) {
            byId("visits").textContent = "—";
            byId("visits-note").textContent = "GoatCounter não configurado";
            help.innerHTML = "Para contar visitas: crie uma conta grátis em goatcounter.com, escolha um código (ex.: <em>lince</em>) e coloque-o em <code>docs/js/config.js</code>. " +
                "Para este número aparecer aqui, ligue em Settings a opção <em>Allow adding visitor counts on your website</em>.";
            return;
        }

        var dashboard = "https://" + config.goatcounter + ".goatcounter.com";
        help.innerHTML = 'Páginas mais vistas, de onde vêm os visitantes, países, navegadores e cliques em "Baixar": <a href="' + dashboard + '" target="_blank" rel="noopener">abrir o painel do GoatCounter</a> (com login).';
        fetch(dashboard + "/counter/TOTAL.json")
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("GoatCounter respondeu " + response.status);
                }

                return response.json();
            })
            .then(function (data) {
                byId("visits").textContent = data.count;
                byId("visits-note").textContent = "desde o início";
            })
            .catch(function (error) {
                // contador público desligado ou sem rede: mostra só o link do painel
                console.warn("Lince: não deu para ler o total de visitas", error);
                byId("visits").textContent = "—";
                byId("visits-note").textContent = "veja no painel do GoatCounter";
            });
    }

    function loadDownloads() {
        var releasesRequest = fetch("https://api.github.com/repos/" + config.repo + "/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" } })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("GitHub respondeu " + response.status);
                }

                return response.json();
            });
        // Lê o histórico direto do repositório: os commits da tarefa diária não republicam o GitHub Pages,
        // então a cópia em data/downloads.json do site ficaria parada.
        var historyRequest = fetch("https://raw.githubusercontent.com/" + config.repo + "/main/docs/data/downloads.json", { cache: "no-store" })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("histórico respondeu " + response.status);
                }

                return response.json();
            })
            .catch(function (error) {
                // sem histórico ainda: o painel mostra só os totais de agora
                console.warn("Lince: histórico de downloads indisponível", error);
                return [];
            });

        Promise.all([releasesRequest, historyRequest])
            .then(function (results) {
                var releases = results[0];
                var history = results[1];
                var total = 0;
                for (var index = 0; index < releases.length; index++) {
                    total += installerDownloads(releases[index]);
                }

                byId("total").textContent = numberFormat.format(total);
                showPeriod("week", sinceDaysAgo(history, total, 7));
                showPeriod("month", sinceDaysAgo(history, total, 30));
                var days = last30Days(dailyFromHistory(history));
                drawChart(days);
                var resizeTimer = 0;
                window.addEventListener("resize", function () {
                    clearTimeout(resizeTimer);
                    resizeTimer = setTimeout(function () {
                        drawChart(days);
                    }, 150);
                });
                drawDailyTable(days);
                drawVersions(releases);
                byId("updated").textContent = new Date().toLocaleString("pt-BR");
            })
            .catch(function (error) {
                console.warn("Lince: não deu para ler os downloads", error);
                byId("total").textContent = "—";
                byId("week").textContent = "—";
                byId("month").textContent = "—";
                byId("chart").innerHTML = '<p class="empty">Sem dados do GitHub no momento.</p>';
                byId("versions").innerHTML = '<p class="empty">Não deu para falar com o GitHub agora (' + escapeHtml(error.message) +
                    "). Confira se o repositório " + escapeHtml(config.repo) + " existe e é público.</p>";
                byId("updated").textContent = new Date().toLocaleString("pt-BR");
            });
    }

    document.addEventListener("DOMContentLoaded", function () {
        byId("toggle-table").addEventListener("click", function () {
            var table = byId("daily-table");
            table.hidden = !table.hidden;
            if (table.hidden) {
                this.textContent = "Ver como tabela";
            } else {
                this.textContent = "Esconder tabela";
            }
        });
        loadDownloads();
        loadVisits();
    });
})();
