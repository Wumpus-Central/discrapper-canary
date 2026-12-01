((e = r.nmd(e)),
    function () {
        "use strict";
        var n = { function: !0, object: !0 },
            i = (n[typeof window] && window) || this,
            a = n[typeof t] && t,
            o = n.object && e && !e.nodeType && e,
            s = a && o && "object" == typeof r.g && r.g;
        s && (s.global === s || s.window === s || s.self === s) && (i = s);
        var l = /\bOpera/,
            u = Object.prototype,
            c = u.hasOwnProperty,
            d = u.toString;
        function f(e) {
            return (e = String(e)).charAt(0).toUpperCase() + e.slice(1);
        }
        function p(e) {
            return ((e = v(e)), /^(?:webOS|i(?:OS|P))/.test(e) ? e : f(e));
        }
        function h(e, t) {
            for (var r in e) c.call(e, r) && t(e[r], r, e);
        }
        function m(e) {
            return null == e ? f(e) : d.call(e).slice(8, -1);
        }
        function g(e) {
            return String(e).replace(/([ -])(?!$)/g, "$1?");
        }
        function y(e, t) {
            var r = null,
                n = function (n, i) {
                    r = t(r, n, i, e);
                },
                i = -1,
                a = e ? e.length : 0;
            if ("number" == typeof a && a > -1 && a <= 0x1fffffffffffff) for (; ++i < a;) n(e[i], i);
            else h(e, n);
            return r;
        }
        function v(e) {
            return String(e).replace(/^ +| +$/g, "");
        }
        function b(e) {
            var t,
                r,
                n,
                a,
                o,
                s = i,
                u = e && "object" == typeof e && "String" != m(e);
            u && ((s = e), (e = null));
            var c = s.navigator || {},
                f = c.userAgent || "";
            e || (e = f);
            var w = u ? !!c.likeChrome : /\bChrome\b/.test(e) && !/internal|\n/i.test(d.toString()),
                _ = "Object",
                E = u && s.java ? "JavaPackage" : m(s.java),
                x = /\bJava/.test(E) && s.java,
                C = x && m(s.environment) == (u ? _ : "Environment"),
                T = x ? "a" : "\u03B1",
                S = x ? "b" : "\u03B2",
                P = s.document || {},
                M = s.operamini || s.opera,
                k = l.test((k = u && M ? M["[[Class]]"] : m(M))) ? k : (M = null),
                A = e,
                R = [],
                O = null,
                I = e == f,
                D = I && M && "function" == typeof M.version && M.version(),
                N = y(
                    [
                        { label: "EdgeHTML", pattern: "Edge" },
                        "Trident",
                        { label: "WebKit", pattern: "AppleWebKit" },
                        "iCab",
                        "Presto",
                        "NetFront",
                        "Tasman",
                        "KHTML",
                        "Gecko",
                    ],
                    function (t, r) {
                        return t || (RegExp("\\b" + (r.pattern || g(r)) + "\\b", "i").exec(e) && (r.label || r));
                    },
                ),
                L = y(
                    [
                        "Adobe AIR",
                        "Arora",
                        "Avant Browser",
                        "Breach",
                        "Camino",
                        "Electron",
                        "Epiphany",
                        "Fennec",
                        "Flock",
                        "Galeon",
                        "GreenBrowser",
                        "iCab",
                        "Iceweasel",
                        "K-Meleon",
                        "Konqueror",
                        "Lunascape",
                        "Maxthon",
                        { label: "Microsoft Edge", pattern: "(?:Edge|Edg|EdgA|EdgiOS)" },
                        "Midori",
                        "Nook Browser",
                        "PaleMoon",
                        "PhantomJS",
                        "Raven",
                        "Rekonq",
                        "RockMelt",
                        { label: "Samsung Internet", pattern: "SamsungBrowser" },
                        "SeaMonkey",
                        { label: "Silk", pattern: "(?:Cloud9|Silk-Accelerated)" },
                        "Sleipnir",
                        "SlimBrowser",
                        { label: "SRWare Iron", pattern: "Iron" },
                        "Sunrise",
                        "Swiftfox",
                        "Vivaldi",
                        "Waterfox",
                        "WebPositive",
                        { label: "Yandex Browser", pattern: "YaBrowser" },
                        { label: "UC Browser", pattern: "UCBrowser" },
                        "Opera Mini",
                        { label: "Opera Mini", pattern: "OPiOS" },
                        "Opera",
                        { label: "Opera", pattern: "OPR" },
                        "Chromium",
                        "Chrome",
                        { label: "Chrome", pattern: "(?:HeadlessChrome)" },
                        { label: "Chrome Mobile", pattern: "(?:CriOS|CrMo)" },
                        { label: "Firefox", pattern: "(?:Firefox|Minefield)" },
                        { label: "Firefox for iOS", pattern: "FxiOS" },
                        { label: "IE", pattern: "IEMobile" },
                        { label: "IE", pattern: "MSIE" },
                        "Safari",
                    ],
                    function (t, r) {
                        return t || (RegExp("\\b" + (r.pattern || g(r)) + "\\b", "i").exec(e) && (r.label || r));
                    },
                ),
                F = $([
                    { label: "BlackBerry", pattern: "BB10" },
                    "BlackBerry",
                    { label: "Galaxy S", pattern: "GT-I9000" },
                    { label: "Galaxy S2", pattern: "GT-I9100" },
                    { label: "Galaxy S3", pattern: "GT-I9300" },
                    { label: "Galaxy S4", pattern: "GT-I9500" },
                    { label: "Galaxy S5", pattern: "SM-G900" },
                    { label: "Galaxy S6", pattern: "SM-G920" },
                    { label: "Galaxy S6 Edge", pattern: "SM-G925" },
                    { label: "Galaxy S7", pattern: "SM-G930" },
                    { label: "Galaxy S7 Edge", pattern: "SM-G935" },
                    "Google TV",
                    "Lumia",
                    "iPad",
                    "iPod",
                    "iPhone",
                    "Kindle",
                    { label: "Kindle Fire", pattern: "(?:Cloud9|Silk-Accelerated)" },
                    "Nexus",
                    "Nook",
                    "PlayBook",
                    "PlayStation Vita",
                    "PlayStation",
                    "TouchPad",
                    "Transformer",
                    { label: "Wii U", pattern: "WiiU" },
                    "Wii",
                    "Xbox One",
                    { label: "Xbox 360", pattern: "Xbox" },
                    "Xoom",
                ]),
                j = y(
                    {
                        Apple: { iPad: 1, iPhone: 1, iPod: 1 },
                        Alcatel: {},
                        Archos: {},
                        Amazon: { Kindle: 1, "Kindle Fire": 1 },
                        Asus: { Transformer: 1 },
                        "Barnes & Noble": { Nook: 1 },
                        BlackBerry: { PlayBook: 1 },
                        Google: { "Google TV": 1, Nexus: 1 },
                        HP: { TouchPad: 1 },
                        HTC: {},
                        Huawei: {},
                        Lenovo: {},
                        LG: {},
                        Microsoft: { Xbox: 1, "Xbox One": 1 },
                        Motorola: { Xoom: 1 },
                        Nintendo: { "Wii U": 1, Wii: 1 },
                        Nokia: { Lumia: 1 },
                        Oppo: {},
                        Samsung: { "Galaxy S": 1, "Galaxy S2": 1, "Galaxy S3": 1, "Galaxy S4": 1 },
                        Sony: { PlayStation: 1, "PlayStation Vita": 1 },
                        Xiaomi: { Mi: 1, Redmi: 1 },
                    },
                    function (t, r, n) {
                        return (
                            t ||
                            ((r[F] ||
                                r[/^[a-z]+(?: +[a-z]+\b)*/i.exec(F)] ||
                                RegExp("\\b" + g(n) + "(?:\\b|\\w*\\d)", "i").exec(e)) &&
                                n)
                        );
                    },
                ),
                B = y(
                    [
                        "Windows Phone",
                        "KaiOS",
                        "Android",
                        "CentOS",
                        { label: "Chrome OS", pattern: "CrOS" },
                        "Debian",
                        { label: "DragonFly BSD", pattern: "DragonFly" },
                        "Fedora",
                        "FreeBSD",
                        "Gentoo",
                        "Haiku",
                        "Kubuntu",
                        "Linux Mint",
                        "OpenBSD",
                        "Red Hat",
                        "SuSE",
                        "Ubuntu",
                        "Xubuntu",
                        "Cygwin",
                        "Symbian OS",
                        "hpwOS",
                        "webOS ",
                        "webOS",
                        "Tablet OS",
                        "Tizen",
                        "Linux",
                        "Mac OS X",
                        "Macintosh",
                        "Mac",
                        "Windows 98;",
                        "Windows ",
                    ],
                    function (t, r) {
                        var n,
                            i,
                            a,
                            o = r.pattern || g(r);
                        return (
                            !t &&
                                (t = RegExp("\\b" + o + "(?:/[\\d.]+|[ \\w.]*)", "i").exec(e)) &&
                                ((n = t),
                                (i = r.label || r),
                                (a = {
                                    "10.0": "10",
                                    6.4: "10 Technical Preview",
                                    6.3: "8.1",
                                    6.2: "8",
                                    6.1: "Server 2008 R2 / 7",
                                    "6.0": "Server 2008 / Vista",
                                    5.2: "Server 2003 / XP 64-bit",
                                    5.1: "XP",
                                    5.01: "2000 SP1",
                                    "5.0": "2000",
                                    "4.0": "NT",
                                    "4.90": "ME",
                                }),
                                o &&
                                    i &&
                                    /^Win/i.test(n) &&
                                    !/^Windows Phone /i.test(n) &&
                                    (a = a[/[\d.]+$/.exec(n)]) &&
                                    (n = "Windows " + a),
                                (n = String(n)),
                                o && i && (n = n.replace(RegExp(o, "i"), i)),
                                (t = n =
                                    p(
                                        n
                                            .replace(/ ce$/i, " CE")
                                            .replace(/\bhpw/i, "web")
                                            .replace(/\bMacintosh\b/, "Mac OS")
                                            .replace(/_PowerPC\b/i, " OS")
                                            .replace(/\b(OS X) [^ \d]+/i, "$1")
                                            .replace(/\bMac (OS X)\b/, "$1")
                                            .replace(/\/(\d)/, " $1")
                                            .replace(/_/g, ".")
                                            .replace(/(?: BePC|[ .]*fc[ \d.]+)$/i, "")
                                            .replace(/\bx86\.64\b/gi, "x86_64")
                                            .replace(/\b(Windows Phone) OS\b/, "$1")
                                            .replace(/\b(Chrome OS \w+) [\d.]+\b/, "$1")
                                            .split(" on ")[0],
                                    ))),
                            t
                        );
                    },
                );
            function $(t) {
                return y(t, function (t, r) {
                    var n = r.pattern || g(r);
                    return (
                        !t &&
                            (t =
                                RegExp("\\b" + n + " *\\d+[.\\w_]*", "i").exec(e) ||
                                RegExp("\\b" + n + " *\\w+-[\\w]*", "i").exec(e) ||
                                RegExp("\\b" + n + "(?:; *(?:[a-z]+[_-])?[a-z]+\\d+|[^ ();-]*)", "i").exec(e)) &&
                            ((t = String(r.label && !RegExp(n, "i").test(r.label) ? r.label : t).split("/"))[1] &&
                                !/[\d.]+/.test(t[0]) &&
                                (t[0] += " " + t[1]),
                            (r = r.label || r),
                            (t = p(
                                t[0]
                                    .replace(RegExp(n, "i"), r)
                                    .replace(RegExp("; *(?:" + r + "[_-])?", "i"), " ")
                                    .replace(RegExp("(" + r + ")[-_.]?(\\w)", "i"), "$1 $2"),
                            ))),
                        t
                    );
                });
            }
            function U(t) {
                return y(t, function (t, r) {
                    return (
                        t ||
                        (RegExp(r + "(?:-[\\d.]+/|(?: for [\\w-]+)?[ /-])([\\d.]+[^ ();/_-]*)", "i").exec(e) || 0)[1] ||
                        null
                    );
                });
            }
            if (
                (N && (N = [N]),
                /\bAndroid\b/.test(B) &&
                    !F &&
                    (a = /\bAndroid[^;]*;(.*?)(?:Build|\) AppleWebKit)\b/i.exec(e)) &&
                    (F = v(a[1]).replace(/^[a-z]{2}-[a-z]{2};\s*/i, "") || null),
                j && !F
                    ? (F = $([j]))
                    : j &&
                      F &&
                      (F = F.replace(RegExp("^(" + g(j) + ")[-_.\\s]", "i"), j + " ").replace(
                          RegExp("^(" + g(j) + ")[-_.]?(\\w)", "i"),
                          j + " $2",
                      )),
                (a = /\bGoogle TV\b/.exec(F)) && (F = a[0]),
                /\bSimulator\b/i.test(e) && (F = (F ? F + " " : "") + "Simulator"),
                "Opera Mini" == L && /\bOPiOS\b/.test(e) && R.push("running in Turbo/Uncompressed mode"),
                "IE" == L && /\blike iPhone OS\b/.test(e)
                    ? ((j = (a = b(e.replace(/like iPhone OS/, ""))).manufacturer), (F = a.product))
                    : /^iP/.test(F)
                      ? (L || (L = "Safari"),
                        (B = "iOS" + ((a = / OS ([\d_]+)/i.exec(e)) ? " " + a[1].replace(/_/g, ".") : "")))
                      : "Konqueror" == L && /^Linux\b/i.test(B)
                        ? (B = "Kubuntu")
                        : (j &&
                                "Google" != j &&
                                ((/Chrome/.test(L) && !/\bMobile Safari\b/i.test(e)) || /\bVita\b/.test(F))) ||
                            (/\bAndroid\b/.test(B) && /^Chrome/.test(L) && /\bVersion\//i.test(e))
                          ? ((L = "Android Browser"), (B = /\bAndroid\b/.test(B) ? B : "Android"))
                          : "Silk" == L
                            ? (/\bMobi/i.test(e) || ((B = "Android"), R.unshift("desktop mode")),
                              /Accelerated *= *true/i.test(e) && R.unshift("accelerated"))
                            : "UC Browser" == L && /\bUCWEB\b/.test(e)
                              ? R.push("speed mode")
                              : "PaleMoon" == L && (a = /\bFirefox\/([\d.]+)\b/.exec(e))
                                ? R.push("identifying as Firefox " + a[1])
                                : "Firefox" == L && (a = /\b(Mobile|Tablet|TV)\b/i.exec(e))
                                  ? (B || (B = "Firefox OS"), F || (F = a[1]))
                                  : !L || (a = !/\bMinefield\b/i.test(e) && /\b(?:Firefox|Safari)\b/.exec(L))
                                    ? (L && !F && /[\/,]|^[^(]+?\)/.test(e.slice(e.indexOf(a + "/") + 8)) && (L = null),
                                      (a = F || j || B) &&
                                          (F || j || /\b(?:Android|Symbian OS|Tablet OS|webOS)\b/.test(B)) &&
                                          (L = /[a-z]+(?: Hat)?/i.exec(/\bAndroid\b/.test(B) ? B : a) + " Browser"))
                                    : "Electron" == L &&
                                      (a = (/\bChrome\/([\d.]+)\b/.exec(e) || 0)[1]) &&
                                      R.push("Chromium " + a),
                D ||
                    (D = U([
                        "(?:Cloud9|CriOS|CrMo|Edge|Edg|EdgA|EdgiOS|FxiOS|HeadlessChrome|IEMobile|Iron|Opera ?Mini|OPiOS|OPR|Raven|SamsungBrowser|Silk(?!/[\\d.]+$)|UCBrowser|YaBrowser)",
                        "Version",
                        g(L),
                        "(?:Firefox|Minefield|NetFront)",
                    ])),
                (a =
                    ("iCab" == N && parseFloat(D) > 3 && "WebKit") ||
                    (/\bOpera\b/.test(L) && (/\bOPR\b/.test(e) ? "Blink" : "Presto")) ||
                    (/\b(?:Midori|Nook|Safari)\b/i.test(e) && !/^(?:Trident|EdgeHTML)$/.test(N) && "WebKit") ||
                    (!N && /\bMSIE\b/i.test(e) && ("Mac OS" == B ? "Tasman" : "Trident")) ||
                    ("WebKit" == N && /\bPlayStation\b(?! Vita\b)/i.test(L) && "NetFront")) && (N = [a]),
                "IE" == L && (a = (/; *(?:XBLWP|ZuneWP)(\d+)/i.exec(e) || 0)[1])
                    ? ((L += " Mobile"),
                      (B = "Windows Phone " + (/\+$/.test(a) ? a : a + ".x")),
                      R.unshift("desktop mode"))
                    : /\bWPDesktop\b/i.test(e)
                      ? ((L = "IE Mobile"),
                        (B = "Windows Phone 8.x"),
                        R.unshift("desktop mode"),
                        D || (D = (/\brv:([\d.]+)/.exec(e) || 0)[1]))
                      : "IE" != L &&
                        "Trident" == N &&
                        (a = /\brv:([\d.]+)/.exec(e)) &&
                        (L && R.push("identifying as " + L + (D ? " " + D : "")), (L = "IE"), (D = a[1])),
                I)
            ) {
                if (
                    ((r = "global"),
                    (n = null != (t = s) ? typeof t[r] : "number"),
                    /^(?:boolean|number|string|undefined)$/.test(n) || ("object" == n && !t[r]))
                )
                    m((a = s.runtime)) == (u ? _ : "ScriptBridgingProxyObject")
                        ? ((L = "Adobe AIR"), (B = a.flash.system.Capabilities.os))
                        : m((a = s.phantom)) == (u ? _ : "RuntimeObject")
                          ? ((L = "PhantomJS"),
                            (D = (a = a.version || null) && a.major + "." + a.minor + "." + a.patch))
                          : "number" == typeof P.documentMode && (a = /\bTrident\/(\d+)/i.exec(e))
                            ? ((D = [D, P.documentMode]),
                              (a = +a[1] + 4) != D[1] && (R.push("IE " + D[1] + " mode"), N && (N[1] = ""), (D[1] = a)),
                              (D = "IE" == L ? String(D[1].toFixed(1)) : D[0]))
                            : "number" == typeof P.documentMode &&
                              /^(?:Chrome|Firefox)\b/.test(L) &&
                              (R.push("masking as " + L + " " + D),
                              (L = "IE"),
                              (D = "11.0"),
                              (N = ["Trident"]),
                              (B = "Windows"));
                else if (
                    (x &&
                        ((A = (a = x.lang.System).getProperty("os.arch")),
                        (B = B || a.getProperty("os.name") + " " + a.getProperty("os.version"))),
                    C)
                ) {
                    try {
                        ((D = s.require("ringo/engine").version.join(".")), (L = "RingoJS"));
                    } catch (e) {
                        (a = s.system) && a.global.system == s.system && ((L = "Narwhal"), B || (B = a[0].os || null));
                    }
                    L || (L = "Rhino");
                } else
                    "object" == typeof s.process &&
                        !s.process.browser &&
                        (a = s.process) &&
                        ("object" == typeof a.versions &&
                            ("string" == typeof a.versions.electron
                                ? (R.push("Node " + a.versions.node), (L = "Electron"), (D = a.versions.electron))
                                : "string" == typeof a.versions.nw &&
                                  (R.push("Chromium " + D, "Node " + a.versions.node),
                                  (L = "NW.js"),
                                  (D = a.versions.nw))),
                        L ||
                            ((L = "Node.js"),
                            (A = a.arch),
                            (B = a.platform),
                            (D = (D = /[\d.]+/.exec(a.version)) ? D[0] : null)));
                B = B && p(B);
            }
            if (
                (D &&
                    (a =
                        /(?:[ab]|dp|pre|[ab]\d+pre)(?:\d+\+?)?$/i.exec(D) ||
                        /(?:alpha|beta)(?: ?\d)?/i.exec(e + ";" + (I && c.appMinorVersion)) ||
                        (/\bMinefield\b/i.test(e) && "a")) &&
                    ((O = /b/i.test(a) ? "beta" : "alpha"),
                    (D = D.replace(RegExp(a + "\\+?$"), "") + ("beta" == O ? S : T) + (/\d+\+?/.exec(a) || ""))),
                "Fennec" == L || ("Firefox" == L && /\b(?:Android|Firefox OS|KaiOS)\b/.test(B)))
            )
                L = "Firefox Mobile";
            else if ("Maxthon" == L && D) D = D.replace(/\.[\d.]+/, ".x");
            else if (/\bXbox\b/i.test(F))
                ("Xbox 360" == F && (B = null), "Xbox 360" == F && /\bIEMobile\b/.test(e) && R.unshift("mobile mode"));
            else if (
                (/^(?:Chrome|IE|Opera)$/.test(L) || (L && !F && !/Browser|Mobi/.test(L))) &&
                ("Windows CE" == B || /Mobi/i.test(e))
            )
                L += " Mobile";
            else if ("IE" == L && I)
                try {
                    null === s.external && R.unshift("platform preview");
                } catch (e) {
                    R.unshift("embedded");
                }
            else
                (/\bBlackBerry\b/.test(F) || /\bBB10\b/.test(e)) &&
                (a = (RegExp(F.replace(/ +/g, " *") + "/([.\\d]+)", "i").exec(e) || 0)[1] || D)
                    ? ((B =
                          ((a = [a, /BB10/.test(e)])[1] ? ((F = null), (j = "BlackBerry")) : "Device Software") +
                          " " +
                          a[0]),
                      (D = null))
                    : this != h &&
                      "Wii" != F &&
                      ((I && M) ||
                          (/Opera/.test(L) && /\b(?:MSIE|Firefox)\b/i.test(e)) ||
                          ("Firefox" == L && /\bOS X (?:\d+\.){2,}/.test(B)) ||
                          ("IE" == L &&
                              ((B && !/^Win/.test(B) && D > 5.5) ||
                                  (/\bWindows XP\b/.test(B) && D > 8) ||
                                  (8 == D && !/\bTrident\b/.test(e))))) &&
                      !l.test((a = b.call(h, e.replace(l, "") + ";"))) &&
                      a.name &&
                      ((a = "ing as " + a.name + ((a = a.version) ? " " + a : "")),
                      l.test(L)
                          ? (/\bIE\b/.test(a) && "Mac OS" == B && (B = null), (a = "identify" + a))
                          : ((a = "mask" + a),
                            (L = k ? p(k.replace(/([a-z])([A-Z])/g, "$1 $2")) : "Opera"),
                            /\bIE\b/.test(a) && (B = null),
                            I || (D = null)),
                      (N = ["Presto"]),
                      R.push(a));
            ((a = (/\bAppleWebKit\/([\d.]+\+?)/i.exec(e) || 0)[1]) &&
                ((a = [parseFloat(a.replace(/\.(\d)$/, ".0$1")), a]),
                "Safari" == L && "+" == a[1].slice(-1)
                    ? ((L = "WebKit Nightly"), (O = "alpha"), (D = a[1].slice(0, -1)))
                    : (D == a[1] || D == (a[2] = (/\bSafari\/([\d.]+\+?)/i.exec(e) || 0)[1])) && (D = null),
                (a[1] = (/\b(?:Headless)?Chrome\/([\d.]+)/i.exec(e) || 0)[1]),
                537.36 == a[0] && 537.36 == a[2] && parseFloat(a[1]) >= 28 && "WebKit" == N && (N = ["Blink"]),
                I && (w || a[1])
                    ? (N && (N[1] = "like Chrome"),
                      (a =
                          a[1] ||
                          ((a = a[0]) < 530
                              ? 1
                              : a < 532
                                ? 2
                                : a < 532.05
                                  ? 3
                                  : a < 533
                                    ? 4
                                    : a < 534.03
                                      ? 5
                                      : a < 534.07
                                        ? 6
                                        : a < 534.1
                                          ? 7
                                          : a < 534.13
                                            ? 8
                                            : a < 534.16
                                              ? 9
                                              : a < 534.24
                                                ? 10
                                                : a < 534.3
                                                  ? 11
                                                  : a < 535.01
                                                    ? 12
                                                    : a < 535.02
                                                      ? "13+"
                                                      : a < 535.07
                                                        ? 15
                                                        : a < 535.11
                                                          ? 16
                                                          : a < 535.19
                                                            ? 17
                                                            : a < 536.05
                                                              ? 18
                                                              : a < 536.1
                                                                ? 19
                                                                : a < 537.01
                                                                  ? 20
                                                                  : a < 537.11
                                                                    ? "21+"
                                                                    : a < 537.13
                                                                      ? 23
                                                                      : a < 537.18
                                                                        ? 24
                                                                        : a < 537.24
                                                                          ? 25
                                                                          : a < 537.36
                                                                            ? 26
                                                                            : "Blink" != N
                                                                              ? "27"
                                                                              : "28")))
                    : (N && (N[1] = "like Safari"),
                      (a =
                          (a = a[0]) < 400
                              ? 1
                              : a < 500
                                ? 2
                                : a < 526
                                  ? 3
                                  : a < 533
                                    ? 4
                                    : a < 534
                                      ? "4+"
                                      : a < 535
                                        ? 5
                                        : a < 537
                                          ? 6
                                          : a < 538
                                            ? 7
                                            : a < 601
                                              ? 8
                                              : a < 602
                                                ? 9
                                                : a < 604
                                                  ? 10
                                                  : a < 606
                                                    ? 11
                                                    : a < 608
                                                      ? 12
                                                      : "12")),
                N && (N[1] += " " + (a += "number" == typeof a ? ".x" : /[.+]/.test(a) ? "" : "+")),
                "Safari" == L && (!D || parseInt(D) > 45)
                    ? (D = a)
                    : "Chrome" == L && /\bHeadlessChrome/i.test(e) && R.unshift("headless")),
                "Opera" == L && (a = /\bzbov|zvav$/.exec(B))
                    ? ((L += " "),
                      R.unshift("desktop mode"),
                      "zvav" == a ? ((L += "Mini"), (D = null)) : (L += "Mobile"),
                      (B = B.replace(RegExp(" *" + a + "$"), "")))
                    : "Safari" == L && /\bChrome\b/.exec(N && N[1])
                      ? (R.unshift("desktop mode"),
                        (L = "Chrome Mobile"),
                        (D = null),
                        /\bOS X\b/.test(B) ? ((j = "Apple"), (B = "iOS 4.3+")) : (B = null))
                      : /\bSRWare Iron\b/.test(L) && !D && (D = U("Chrome")),
                D &&
                    0 == D.indexOf((a = /[\d.]+$/.exec(B))) &&
                    e.indexOf("/" + a + "-") > -1 &&
                    (B = v(B.replace(a, ""))),
                B &&
                    -1 != B.indexOf(L) &&
                    !RegExp(L + " OS").test(B) &&
                    (B = B.replace(RegExp(" *" + g(L) + " *"), "")),
                N &&
                    !/\b(?:Avant|Nook)\b/.test(L) &&
                    (/Browser|Lunascape|Maxthon/.test(L) ||
                        ("Safari" != L && /^iOS/.test(B) && /\bSafari\b/.test(N[1])) ||
                        (/^(?:Adobe|Arora|Breach|Midori|Opera|Phantom|Rekonq|Rock|Samsung Internet|Sleipnir|SRWare Iron|Vivaldi|Web)/.test(
                            L,
                        ) &&
                            N[1])) &&
                    (a = N[N.length - 1]) &&
                    R.push(a),
                R.length && (R = ["(" + R.join("; ") + ")"]),
                j && F && 0 > F.indexOf(j) && R.push("on " + j),
                F && R.push((/^on /.test(R[R.length - 1]) ? "" : "on ") + F),
                B &&
                    ((o = (a = / ([\d.+]+)$/.exec(B)) && "/" == B.charAt(B.length - a[0].length - 1)),
                    (B = {
                        architecture: 32,
                        family: a && !o ? B.replace(a[0], "") : B,
                        version: a ? a[1] : null,
                        toString: function () {
                            var e = this.version;
                            return this.family + (e && !o ? " " + e : "") + (64 == this.architecture ? " 64-bit" : "");
                        },
                    })),
                (a = /\b(?:AMD|IA|Win|WOW|x86_|x)64\b/i.exec(A)) && !/\bi686\b/i.test(A)
                    ? (B && ((B.architecture = 64), (B.family = B.family.replace(RegExp(" *" + a), ""))),
                      L &&
                          (/\bWOW64\b/i.test(e) ||
                              (I && /\w(?:86|32)$/.test(c.cpuClass || c.platform) && !/\bWin64; x64\b/i.test(e))) &&
                          R.unshift("32-bit"))
                    : B && /^OS X/.test(B.family) && "Chrome" == L && parseFloat(D) >= 39 && (B.architecture = 64),
                e || (e = null));
            var W = {};
            return (
                (W.description = e),
                (W.layout = N && N[0]),
                (W.manufacturer = j),
                (W.name = L),
                (W.prerelease = O),
                (W.product = F),
                (W.ua = e),
                (W.version = L && D),
                (W.os = B || {
                    architecture: null,
                    family: null,
                    version: null,
                    toString: function () {
                        return "null";
                    },
                }),
                (W.parse = b),
                (W.toString = function () {
                    return this.description || "";
                }),
                W.version && R.unshift(D),
                W.name && R.unshift(L),
                B &&
                    L &&
                    !(B == String(B).split(" ")[0] && (B == L.split(" ")[0] || F)) &&
                    R.push(F ? "(" + B + ")" : "on " + B),
                R.length && (W.description = R.join(" ")),
                W
            );
        }
        var w = b();
        "function" == typeof define && "object" == typeof define.amd && define.amd
            ? ((i.platform = w),
              define(function () {
                  return w;
              }))
            : a && o
              ? h(w, function (e, t) {
                    a[t] = e;
                })
              : (i.platform = w);
    }.call(this));
