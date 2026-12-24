// Textos do site nos 4 idiomas do Lince. A página usa data-i18n="chave" (texto) e data-i18n-html="chave" (com links).
(function () {
    var texts = {
        pt: {
            "nav.features": "Recursos", "nav.safety": "Segurança", "nav.faq": "Perguntas",
            "hero.title": "Descubra o que está enchendo o seu disco",
            "hero.lead": "O Lince mostra em minutos as pastas e os arquivos que mais ocupam espaço no Windows e ajuda a liberar espaço com segurança. Grátis, sem anúncios e sem coletar seus dados.",
            "hero.download": "Baixar o Lince", "hero.more": "Ver recursos",
            "badge.free": "Grátis", "badge.noads": "Sem anúncios", "badge.nodata": "Não coleta seus dados", "badge.offline": "Funciona sem internet",
            "features.title": "Tudo para liberar espaço, sem complicação",
            "features.lead": "Sem termos técnicos: o Lince explica o que é cada coisa e o que dá para fazer.",
            "f1.t": "Pontos críticos", "f1.d": "As pastas exatas onde o espaço está acumulado, com uma explicação do que é cada uma e o que fazer.",
            "f2.t": "Limpeza rápida", "f2.d": "Temporários e caches de navegador, do Windows Update e de jogos, que o Windows recria sozinho.",
            "f3.t": "Arquivos duplicados", "f3.d": "Encontra cópias iguais, conferidas pelo conteúdo, e deixa você escolher quais manter.",
            "f4.t": "Mover pastas grandes", "f4.d": "Leva pastas pesadas para outro disco, conferindo a cópia antes de apagar o original.",
            "f5.t": "Saúde do disco", "f5.d": "Mostra se o SSD ou HD está saudável: temperatura, desgaste e horas de uso.",
            "f6.t": "Histórico", "f6.d": "Tudo o que foi apagado, movido ou limpo fica registrado, com data e tamanho.",
            "safety.title": "Feito para não apagar o que não deve",
            "safety.lead": "Um programa que apaga arquivos precisa ser cuidadoso. O Lince é testado contra os erros que já fizeram outros programas perderem dados.",
            "s1.t": "Vai para a Lixeira", "s1.d": "Por padrão, nada é apagado de vez: dá para restaurar.",
            "s2.t": "Protege o Windows", "s2.d": "Recusa apagar pastas do sistema, a raiz do disco e caminhos incompletos.",
            "s3.t": "Não segue atalhos de pasta", "s3.d": "Nunca apaga o que está do outro lado de um atalho (junction ou link).",
            "s4.t": "Confere antes de apagar", "s4.d": "Ao mover, compara a cópia byte a byte e mantém o original se algo mudou.",
            "s5.t": "Você decide", "s5.d": "Nada é apagado sem você ver a lista e confirmar.",
            "privacy.title": "Seus dados ficam no seu computador",
            "privacy.p1": "O Lince não tem conta, propaganda nem rastreamento. Seus arquivos e a lista deles nunca saem do computador.",
            "privacy.p2": "A internet só é usada se você quiser mandar uma sugestão, e só vai o que você escrever.",
            "privacy.link": "Ler a Política de Privacidade",
            "shot2.title": "A saúde do disco num olhar", "shot2.lead": "Veja se o seu SSD ou HD está bem antes que ele dê problema.",
            "faq.title": "Perguntas frequentes",
            "q1": "Apareceu “O Windows protegeu o computador”. É seguro?",
            "a1": "Esse aviso (SmartScreen) aparece em todo programa novo que ainda não tem assinatura digital paga. Para continuar:",
            "a1.s1": "Clique em “Mais informações”.", "a1.s2": "Clique em “Executar assim mesmo”.",
            "q2": "O Lince é grátis mesmo?", "a2": "Sim. Grátis, sem anúncios no programa e sem versão paga.",
            "q3": "Precisa rodar como administrador?", "a3": "Não é obrigatório. Como administrador, o Lince vê todas as pastas e a saúde completa do disco; sem isso, algumas pastas do sistema ficam de fora.",
            "q4": "Quais são os requisitos?", "a4": "Windows 10 ou 11, com o .NET Framework 4.5 ou mais novo (já vem no Windows). O instalador tem cerca de 2,3 MB.",
            "q5": "Como atualizar?", "a5": "Baixe a versão nova e rode o instalador: ele percebe que o Lince já está instalado e atualiza na mesma pasta, mantendo suas configurações.",
            "q6": "Como desinstalar?", "a6": "Pelo Windows: Configurações > Aplicativos > Lince > Desinstalar. O desinstalador pergunta se você quer apagar também as configurações e o histórico.",
            "cta.title": "Pronto para liberar espaço?", "cta.lead": "Baixe, instale e veja em minutos o que está enchendo o seu disco.",
            "footer.tagline": "Programa grátis para Windows que mostra o que está enchendo o seu disco e ajuda a liberar espaço com segurança.", "footer.product": "Produto", "footer.versions": "Todas as versões", "footer.legal": "Legal", "footer.contact": "Contato",
            "footer.terms": "Termos de Uso", "footer.privacy": "Política de Privacidade", "footer.made": "Feito no Brasil",
            "download.version": "Baixar o Lince {0}", "download.size": "{0} MB",
            "download.soon": "Em breve", "download.soonNote": "A primeira versão ainda vai ser publicada."
        },
        en: {
            "nav.features": "Features", "nav.safety": "Safety", "nav.faq": "FAQ",
            "hero.title": "Find out what is filling up your disk",
            "hero.lead": "Lince shows in minutes which folders and files take up the most space on Windows and helps you free up space safely. Free, no ads, and it does not collect your data.",
            "hero.download": "Download Lince", "hero.more": "See features",
            "hero.meta": "Windows 10 and 11 · Português, English, Español, 中文",
            "badge.free": "Free", "badge.noads": "No ads", "badge.nodata": "Does not collect your data", "badge.offline": "Works offline",
            "features.title": "Everything to free up space, without the hassle",
            "features.lead": "No jargon: Lince explains what each thing is and what you can do about it.",
            "f1.t": "Hotspots", "f1.d": "The exact folders where space has piled up, with an explanation of what each one is and what to do.",
            "f2.t": "Quick cleanup", "f2.d": "Temporary files and caches from browsers, Windows Update and games, which Windows recreates by itself.",
            "f3.t": "Duplicate files", "f3.d": "Finds identical copies, checked by content, and lets you choose which ones to keep.",
            "f4.t": "Move large folders", "f4.d": "Moves heavy folders to another disk, checking the copy before deleting the original.",
            "f5.t": "Disk health", "f5.d": "Shows whether your SSD or HDD is healthy: temperature, wear and power-on hours.",
            "f6.t": "History", "f6.d": "Everything deleted, moved or cleaned is recorded, with date and size.",
            "safety.title": "Built not to delete what it shouldn't",
            "safety.lead": "A program that deletes files has to be careful. Lince is tested against the mistakes that made other programs lose data.",
            "s1.t": "Goes to the Recycle Bin", "s1.d": "By default nothing is deleted for good: you can restore it.",
            "s2.t": "Protects Windows", "s2.d": "Refuses to delete system folders, the root of a disk and incomplete paths.",
            "s3.t": "Does not follow folder shortcuts", "s3.d": "Never deletes what is on the other side of a shortcut (junction or link).",
            "s4.t": "Checks before deleting", "s4.d": "When moving, compares the copy byte by byte and keeps the original if anything changed.",
            "s5.t": "You decide", "s5.d": "Nothing is deleted until you see the list and confirm.",
            "privacy.title": "Your data stays on your computer",
            "privacy.p1": "Lince has no account, ads or tracking. Your files and the list of them never leave your computer.",
            "privacy.p2": "The internet is only used if you choose to send feedback, and only what you write is sent.",
            "privacy.link": "Read the Privacy Policy",
            "shot2.title": "Disk health at a glance", "shot2.lead": "See whether your SSD or HDD is fine before it causes trouble.",
            "faq.title": "Frequently asked questions",
            "q1": "I got “Windows protected your PC”. Is it safe?",
            "a1": "This warning (SmartScreen) appears for every new program that does not yet have a paid digital signature. To continue:",
            "a1.s1": "Click “More info”.", "a1.s2": "Click “Run anyway”.",
            "q2": "Is Lince really free?", "a2": "Yes. Free, with no ads in the program and no paid version.",
            "q3": "Does it need to run as administrator?", "a3": "It is not required. As administrator, Lince sees every folder and the full disk health; without it, some system folders are left out.",
            "q4": "What are the requirements?", "a4": "Windows 10 or 11, with .NET Framework 4.5 or newer (it comes with Windows). The installer is about 2.3 MB.",
            "q5": "How do I update?", "a5": "Download the new version and run the installer: it notices that Lince is already installed and updates it in the same folder, keeping your settings.",
            "q6": "How do I uninstall?", "a6": "Through Windows: Settings > Apps > Lince > Uninstall. The uninstaller asks whether you also want to delete your settings and history.",
            "cta.title": "Ready to free up space?", "cta.lead": "Download, install and see in minutes what is filling up your disk.",
            "footer.tagline": "Free Windows program that shows what is filling up your disk and helps you free up space safely.", "footer.product": "Product", "footer.versions": "All versions", "footer.legal": "Legal", "footer.contact": "Contact",
            "footer.terms": "Terms of Use", "footer.privacy": "Privacy Policy", "footer.made": "Made in Brazil",
            "download.version": "Download Lince {0}", "download.size": "{0} MB",
            "download.soon": "Coming soon", "download.soonNote": "The first version has not been published yet."
        },
        es: {
            "nav.features": "Funciones", "nav.safety": "Seguridad", "nav.faq": "Preguntas",
            "hero.title": "Descubre qué está llenando tu disco",
            "hero.lead": "Lince muestra en minutos las carpetas y los archivos que más espacio ocupan en Windows y ayuda a liberar espacio de forma segura. Gratis, sin anuncios y sin recopilar tus datos.",
            "hero.download": "Descargar Lince", "hero.more": "Ver funciones",
            "hero.meta": "Windows 10 y 11 · Português, English, Español, 中文",
            "badge.free": "Gratis", "badge.noads": "Sin anuncios", "badge.nodata": "No recopila tus datos", "badge.offline": "Funciona sin internet",
            "features.title": "Todo para liberar espacio, sin complicaciones",
            "features.lead": "Sin términos técnicos: Lince explica qué es cada cosa y qué se puede hacer.",
            "f1.t": "Puntos críticos", "f1.d": "Las carpetas exactas donde se acumula el espacio, con una explicación de qué es cada una y qué hacer.",
            "f2.t": "Limpieza rápida", "f2.d": "Temporales y cachés del navegador, de Windows Update y de juegos, que Windows vuelve a crear solo.",
            "f3.t": "Archivos duplicados", "f3.d": "Encuentra copias idénticas, comprobadas por el contenido, y te deja elegir cuáles conservar.",
            "f4.t": "Mover carpetas grandes", "f4.d": "Lleva carpetas pesadas a otro disco, comprobando la copia antes de borrar el original.",
            "f5.t": "Salud del disco", "f5.d": "Muestra si tu SSD o HDD está sano: temperatura, desgaste y horas de uso.",
            "f6.t": "Historial", "f6.d": "Todo lo que se borró, movió o limpió queda registrado, con fecha y tamaño.",
            "safety.title": "Hecho para no borrar lo que no debe",
            "safety.lead": "Un programa que borra archivos tiene que ser cuidadoso. Lince se prueba contra los errores que hicieron que otros programas perdieran datos.",
            "s1.t": "Va a la Papelera", "s1.d": "Por defecto, nada se borra para siempre: se puede restaurar.",
            "s2.t": "Protege Windows", "s2.d": "Se niega a borrar carpetas del sistema, la raíz del disco y rutas incompletas.",
            "s3.t": "No sigue accesos directos de carpeta", "s3.d": "Nunca borra lo que está al otro lado de un acceso directo (junction o enlace).",
            "s4.t": "Comprueba antes de borrar", "s4.d": "Al mover, compara la copia byte a byte y conserva el original si algo cambió.",
            "s5.t": "Tú decides", "s5.d": "Nada se borra sin que veas la lista y confirmes.",
            "privacy.title": "Tus datos se quedan en tu computadora",
            "privacy.p1": "Lince no tiene cuenta, publicidad ni rastreo. Tus archivos y la lista de ellos nunca salen de tu computadora.",
            "privacy.p2": "Internet solo se usa si quieres enviar una sugerencia, y solo se envía lo que escribas.",
            "privacy.link": "Leer la Política de Privacidad",
            "shot2.title": "La salud del disco de un vistazo", "shot2.lead": "Comprueba si tu SSD o HDD está bien antes de que dé problemas.",
            "faq.title": "Preguntas frecuentes",
            "q1": "Apareció “Windows protegió tu PC”. ¿Es seguro?",
            "a1": "Este aviso (SmartScreen) aparece en todo programa nuevo que aún no tiene una firma digital de pago. Para continuar:",
            "a1.s1": "Haz clic en “Más información”.", "a1.s2": "Haz clic en “Ejecutar de todas formas”.",
            "q2": "¿Lince es gratis de verdad?", "a2": "Sí. Gratis, sin anuncios en el programa y sin versión de pago.",
            "q3": "¿Hay que ejecutarlo como administrador?", "a3": "No es obligatorio. Como administrador, Lince ve todas las carpetas y la salud completa del disco; sin eso, algunas carpetas del sistema quedan fuera.",
            "q4": "¿Cuáles son los requisitos?", "a4": "Windows 10 u 11, con .NET Framework 4.5 o más reciente (ya viene con Windows). El instalador ocupa unos 2,3 MB.",
            "q5": "¿Cómo actualizar?", "a5": "Descarga la versión nueva y ejecuta el instalador: detecta que Lince ya está instalado y lo actualiza en la misma carpeta, conservando tu configuración.",
            "q6": "¿Cómo desinstalar?", "a6": "Desde Windows: Configuración > Aplicaciones > Lince > Desinstalar. El desinstalador pregunta si también quieres borrar la configuración y el historial.",
            "cta.title": "¿Listo para liberar espacio?", "cta.lead": "Descarga, instala y descubre en minutos qué está llenando tu disco.",
            "footer.tagline": "Programa gratuito para Windows que muestra qué está llenando tu disco y ayuda a liberar espacio de forma segura.", "footer.product": "Producto", "footer.versions": "Todas las versiones", "footer.legal": "Legal", "footer.contact": "Contacto",
            "footer.terms": "Términos de Uso", "footer.privacy": "Política de Privacidad", "footer.made": "Hecho en Brasil",
            "download.version": "Descargar Lince {0}", "download.size": "{0} MB",
            "download.soon": "Próximamente", "download.soonNote": "La primera versión todavía no se ha publicado."
        },
        zh: {
            "nav.features": "功能", "nav.safety": "安全", "nav.faq": "常见问题",
            "hero.title": "找出是什么占满了你的磁盘",
            "hero.lead": "Lince 能在几分钟内显示 Windows 中占用空间最多的文件夹和文件，并帮助你安全地释放空间。免费、无广告，也不收集你的数据。",
            "hero.download": "下载 Lince", "hero.more": "查看功能",
            "hero.meta": "Windows 10 和 11 · Português, English, Español, 中文",
            "badge.free": "免费", "badge.noads": "无广告", "badge.nodata": "不收集你的数据", "badge.offline": "无需联网",
            "features.title": "释放空间所需的一切，简单易用",
            "features.lead": "没有专业术语：Lince 会解释每一项是什么，以及可以怎么处理。",
            "f1.t": "空间热点", "f1.d": "精确显示空间堆积在哪些文件夹，并说明每个文件夹是什么、该怎么处理。",
            "f2.t": "快速清理", "f2.d": "清理浏览器、Windows 更新和游戏的临时文件与缓存，Windows 会自动重新创建它们。",
            "f3.t": "重复文件", "f3.d": "按内容查找完全相同的副本，并让你选择保留哪些。",
            "f4.t": "移动大文件夹", "f4.d": "将占用空间大的文件夹移到另一个磁盘，删除原件前先核对副本。",
            "f5.t": "磁盘健康", "f5.d": "显示 SSD 或机械硬盘是否健康：温度、磨损和通电时间。",
            "f6.t": "历史记录", "f6.d": "所有删除、移动或清理过的内容都会被记录，包括日期和大小。",
            "safety.title": "专为不误删而设计",
            "safety.lead": "会删除文件的程序必须足够谨慎。Lince 针对曾导致其他程序丢失数据的错误进行了测试。",
            "s1.t": "移到回收站", "s1.d": "默认情况下不会永久删除任何内容，可以随时恢复。",
            "s2.t": "保护 Windows", "s2.d": "拒绝删除系统文件夹、磁盘根目录和不完整的路径。",
            "s3.t": "不跟随文件夹快捷方式", "s3.d": "绝不删除快捷方式（交接点或链接）另一端的内容。",
            "s4.t": "删除前先核对", "s4.d": "移动时逐字节比较副本，如果原件有任何变化则保留原件。",
            "s5.t": "由你决定", "s5.d": "在你查看列表并确认之前，不会删除任何内容。",
            "privacy.title": "你的数据留在你的电脑上",
            "privacy.p1": "Lince 没有账户、广告或跟踪。你的文件及文件列表永远不会离开你的电脑。",
            "privacy.p2": "只有当你想发送反馈时才会使用网络，而且只会发送你写的内容。",
            "privacy.link": "阅读隐私政策",
            "shot2.title": "磁盘健康一目了然", "shot2.lead": "在 SSD 或机械硬盘出问题之前，先看看它是否状态良好。",
            "faq.title": "常见问题",
            "q1": "出现了“Windows 已保护你的电脑”。安全吗？",
            "a1": "所有还没有付费数字签名的新程序都会出现这个提示（SmartScreen）。要继续：",
            "a1.s1": "点击“更多信息”。", "a1.s2": "点击“仍要运行”。",
            "q2": "Lince 真的免费吗？", "a2": "是的。完全免费，程序内没有广告，也没有付费版本。",
            "q3": "需要以管理员身份运行吗？", "a3": "不是必须的。以管理员身份运行时，Lince 可以查看所有文件夹和完整的磁盘健康信息；否则会跳过部分系统文件夹。",
            "q4": "有什么系统要求？", "a4": "Windows 10 或 11，并安装 .NET Framework 4.5 或更高版本（Windows 已自带）。安装程序约 2.3 MB。",
            "q5": "如何更新？", "a5": "下载新版本并运行安装程序：它会发现 Lince 已经安装，并在同一文件夹中更新，同时保留你的设置。",
            "q6": "如何卸载？", "a6": "通过 Windows：设置 > 应用 > Lince > 卸载。卸载程序会询问你是否同时删除设置和历史记录。",
            "cta.title": "准备好释放空间了吗？", "cta.lead": "下载、安装，几分钟内就能看到是什么占满了你的磁盘。",
            "footer.tagline": "免费的 Windows 程序，显示是什么占满了你的磁盘，并帮助你安全地释放空间。", "footer.product": "产品", "footer.versions": "所有版本", "footer.legal": "法律信息", "footer.contact": "联系方式",
            "footer.terms": "使用条款", "footer.privacy": "隐私政策", "footer.made": "巴西制作",
            "download.version": "下载 Lince {0}", "download.size": "{0} MB",
            "download.soon": "即将推出", "download.soonNote": "第一个版本尚未发布。"
        }
    };

    var names = { pt: "Português", en: "English", es: "Español", zh: "中文" };
    var htmlLang = { pt: "pt-BR", en: "en", es: "es", zh: "zh-CN" };

    function pickLanguage() {
        var saved = "";
        try {
            var stored = localStorage.getItem("lince-lang");
            if (stored) {
                saved = stored;
            }
        } catch (error) {
            // navegador sem localStorage (modo privado): usa o idioma do navegador
            console.warn("Lince: não deu para ler o idioma salvo", error);
        }

        if (texts[saved]) {
            return saved;
        }

        var browser = "pt";
        if (navigator.language) {
            browser = navigator.language.slice(0, 2).toLowerCase();
        }

        if (texts[browser]) {
            return browser;
        }

        return "en";
    }

    var current = pickLanguage();

    function text(key) {
        var value = texts[current][key];
        if (value === undefined) {
            value = texts.pt[key];
        }

        if (value === undefined) {
            console.warn("Lince: texto sem tradução: " + key);
            return key;
        }

        return value;
    }

    function format(key) {
        var value = text(key);
        for (var index = 1; index < arguments.length; index++) {
            value = value.split("{" + (index - 1) + "}").join(arguments[index]);
        }

        return value;
    }

    function apply() {
        document.documentElement.lang = htmlLang[current];
        var nodes = document.querySelectorAll("[data-i18n]");
        for (var index = 0; index < nodes.length; index++) {
            nodes[index].textContent = text(nodes[index].getAttribute("data-i18n"));
        }

        var legal = document.querySelectorAll("[data-legal]");
        for (var position = 0; position < legal.length; position++) {
            legal[position].href = "legal/" + legal[position].getAttribute("data-legal") + "." + current + ".html";
        }

        var select = document.getElementById("lang");
        if (select) {
            select.value = current;
        }

        document.dispatchEvent(new CustomEvent("lince-lang"));
    }

    function setLanguage(language) {
        if (!texts[language]) {
            return;
        }

        current = language;
        try {
            localStorage.setItem("lince-lang", language);
        } catch (error) {
            // sem localStorage o idioma vale só nesta visita
            console.warn("Lince: não deu para salvar o idioma", error);
        }

        apply();
    }

    window.LinceI18n = { text: text, format: format, apply: apply, setLanguage: setLanguage, names: names, current: function () { return current; } };

    document.addEventListener("DOMContentLoaded", function () {
        var select = document.getElementById("lang");
        if (select) {
            for (var key in names) {
                var option = document.createElement("option");
                option.value = key;
                option.textContent = names[key];
                select.appendChild(option);
            }

            select.addEventListener("change", function () {
                setLanguage(select.value);
            });
        }

        apply();
    });
})();
