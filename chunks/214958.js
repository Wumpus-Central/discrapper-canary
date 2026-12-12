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
        function h(e) {
            return ((e = v(e)), /^(?:webOS|i(?:OS|P))/.test(e) ? e : f(e));
        }
        function p(e, t) {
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
            else p(e, n);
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
            var _ = u ? !!c.likeChrome : /\bChrome\b/.test(e) && !/internal|\n/i.test(d.toString()),
                w = "Object",
                E = u && s.java ? "JavaPackage" : m(s.java),
                x = /\bJava/.test(E) && s.java,
                T = x && m(s.environment) == (u ? w : "Environment"),
                C = x ? "a" : "\u03B1",
                P = x ? "b" : "\u03B2",
                S = s.document || {},
                k = s.operamini || s.opera,
                A = l.test((A = u && k ? k["[[Class]]"] : m(k))) ? A : (k = null),
                M = e,
                R = [],
                O = null,
                I = e == f,
                D = I && k && "function" == typeof k.version && k.version(),
                L = y(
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
                N = y(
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
                F = B([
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
                V = y(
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
                                    h(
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
            function B(t) {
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
                            (t = h(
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
                (L && (L = [L]),
                /\bAndroid\b/.test(V) &&
                    !F &&
                    (a = /\bAndroid[^;]*;(.*?)(?:Build|\) AppleWebKit)\b/i.exec(e)) &&
                    (F = v(a[1]).replace(/^[a-z]{2}-[a-z]{2};\s*/i, "") || null),
                j && !F
                    ? (F = B([j]))
                    : j &&
                      F &&
                      (F = F.replace(RegExp("^(" + g(j) + ")[-_.\\s]", "i"), j + " ").replace(
                          RegExp("^(" + g(j) + ")[-_.]?(\\w)", "i"),
                          j + " $2",
                      )),
                (a = /\bGoogle TV\b/.exec(F)) && (F = a[0]),
                /\bSimulator\b/i.test(e) && (F = (F ? F + " " : "") + "Simulator"),
                "Opera Mini" == N && /\bOPiOS\b/.test(e) && R.push("running in Turbo/Uncompressed mode"),
                "IE" == N && /\blike iPhone OS\b/.test(e)
                    ? ((j = (a = b(e.replace(/like iPhone OS/, ""))).manufacturer), (F = a.product))
                    : /^iP/.test(F)
                      ? (N || (N = "Safari"),
                        (V = "iOS" + ((a = / OS ([\d_]+)/i.exec(e)) ? " " + a[1].replace(/_/g, ".") : "")))
                      : "Konqueror" == N && /^Linux\b/i.test(V)
                        ? (V = "Kubuntu")
                        : (j &&
                                "Google" != j &&
                                ((/Chrome/.test(N) && !/\bMobile Safari\b/i.test(e)) || /\bVita\b/.test(F))) ||
                            (/\bAndroid\b/.test(V) && /^Chrome/.test(N) && /\bVersion\//i.test(e))
                          ? ((N = "Android Browser"), (V = /\bAndroid\b/.test(V) ? V : "Android"))
                          : "Silk" == N
                            ? (/\bMobi/i.test(e) || ((V = "Android"), R.unshift("desktop mode")),
                              /Accelerated *= *true/i.test(e) && R.unshift("accelerated"))
                            : "UC Browser" == N && /\bUCWEB\b/.test(e)
                              ? R.push("speed mode")
                              : "PaleMoon" == N && (a = /\bFirefox\/([\d.]+)\b/.exec(e))
                                ? R.push("identifying as Firefox " + a[1])
                                : "Firefox" == N && (a = /\b(Mobile|Tablet|TV)\b/i.exec(e))
                                  ? (V || (V = "Firefox OS"), F || (F = a[1]))
                                  : !N || (a = !/\bMinefield\b/i.test(e) && /\b(?:Firefox|Safari)\b/.exec(N))
                                    ? (N && !F && /[\/,]|^[^(]+?\)/.test(e.slice(e.indexOf(a + "/") + 8)) && (N = null),
                                      (a = F || j || V) &&
                                          (F || j || /\b(?:Android|Symbian OS|Tablet OS|webOS)\b/.test(V)) &&
                                          (N = /[a-z]+(?: Hat)?/i.exec(/\bAndroid\b/.test(V) ? V : a) + " Browser"))
                                    : "Electron" == N &&
                                      (a = (/\bChrome\/([\d.]+)\b/.exec(e) || 0)[1]) &&
                                      R.push("Chromium " + a),
                D ||
                    (D = U([
                        "(?:Cloud9|CriOS|CrMo|Edge|Edg|EdgA|EdgiOS|FxiOS|HeadlessChrome|IEMobile|Iron|Opera ?Mini|OPiOS|OPR|Raven|SamsungBrowser|Silk(?!/[\\d.]+$)|UCBrowser|YaBrowser)",
                        "Version",
                        g(N),
                        "(?:Firefox|Minefield|NetFront)",
                    ])),
                (a =
                    ("iCab" == L && parseFloat(D) > 3 && "WebKit") ||
                    (/\bOpera\b/.test(N) && (/\bOPR\b/.test(e) ? "Blink" : "Presto")) ||
                    (/\b(?:Midori|Nook|Safari)\b/i.test(e) && !/^(?:Trident|EdgeHTML)$/.test(L) && "WebKit") ||
                    (!L && /\bMSIE\b/i.test(e) && ("Mac OS" == V ? "Tasman" : "Trident")) ||
                    ("WebKit" == L && /\bPlayStation\b(?! Vita\b)/i.test(N) && "NetFront")) && (L = [a]),
                "IE" == N && (a = (/; *(?:XBLWP|ZuneWP)(\d+)/i.exec(e) || 0)[1])
                    ? ((N += " Mobile"),
                      (V = "Windows Phone " + (/\+$/.test(a) ? a : a + ".x")),
                      R.unshift("desktop mode"))
                    : /\bWPDesktop\b/i.test(e)
                      ? ((N = "IE Mobile"),
                        (V = "Windows Phone 8.x"),
                        R.unshift("desktop mode"),
                        D || (D = (/\brv:([\d.]+)/.exec(e) || 0)[1]))
                      : "IE" != N &&
                        "Trident" == L &&
                        (a = /\brv:([\d.]+)/.exec(e)) &&
                        (N && R.push("identifying as " + N + (D ? " " + D : "")), (N = "IE"), (D = a[1])),
                I)
            ) {
                if (
                    ((r = "global"),
                    (n = null != (t = s) ? typeof t[r] : "number"),
                    /^(?:boolean|number|string|undefined)$/.test(n) || ("object" == n && !t[r]))
                )
                    m((a = s.runtime)) == (u ? w : "ScriptBridgingProxyObject")
                        ? ((N = "Adobe AIR"), (V = a.flash.system.Capabilities.os))
                        : m((a = s.phantom)) == (u ? w : "RuntimeObject")
                          ? ((N = "PhantomJS"),
                            (D = (a = a.version || null) && a.major + "." + a.minor + "." + a.patch))
                          : "number" == typeof S.documentMode && (a = /\bTrident\/(\d+)/i.exec(e))
                            ? ((D = [D, S.documentMode]),
                              (a = +a[1] + 4) != D[1] && (R.push("IE " + D[1] + " mode"), L && (L[1] = ""), (D[1] = a)),
                              (D = "IE" == N ? String(D[1].toFixed(1)) : D[0]))
                            : "number" == typeof S.documentMode &&
                              /^(?:Chrome|Firefox)\b/.test(N) &&
                              (R.push("masking as " + N + " " + D),
                              (N = "IE"),
                              (D = "11.0"),
                              (L = ["Trident"]),
                              (V = "Windows"));
                else if (
                    (x &&
                        ((M = (a = x.lang.System).getProperty("os.arch")),
                        (V = V || a.getProperty("os.name") + " " + a.getProperty("os.version"))),
                    T)
                ) {
                    try {
                        ((D = s.require("ringo/engine").version.join(".")), (N = "RingoJS"));
                    } catch (e) {
                        (a = s.system) && a.global.system == s.system && ((N = "Narwhal"), V || (V = a[0].os || null));
                    }
                    N || (N = "Rhino");
                } else
                    "object" == typeof s.process &&
                        !s.process.browser &&
                        (a = s.process) &&
                        ("object" == typeof a.versions &&
                            ("string" == typeof a.versions.electron
                                ? (R.push("Node " + a.versions.node), (N = "Electron"), (D = a.versions.electron))
                                : "string" == typeof a.versions.nw &&
                                  (R.push("Chromium " + D, "Node " + a.versions.node),
                                  (N = "NW.js"),
                                  (D = a.versions.nw))),
                        N ||
                            ((N = "Node.js"),
                            (M = a.arch),
                            (V = a.platform),
                            (D = (D = /[\d.]+/.exec(a.version)) ? D[0] : null)));
                V = V && h(V);
            }
            if (
                (D &&
                    (a =
                        /(?:[ab]|dp|pre|[ab]\d+pre)(?:\d+\+?)?$/i.exec(D) ||
                        /(?:alpha|beta)(?: ?\d)?/i.exec(e + ";" + (I && c.appMinorVersion)) ||
                        (/\bMinefield\b/i.test(e) && "a")) &&
                    ((O = /b/i.test(a) ? "beta" : "alpha"),
                    (D = D.replace(RegExp(a + "\\+?$"), "") + ("beta" == O ? P : C) + (/\d+\+?/.exec(a) || ""))),
                "Fennec" == N || ("Firefox" == N && /\b(?:Android|Firefox OS|KaiOS)\b/.test(V)))
            )
                N = "Firefox Mobile";
            else if ("Maxthon" == N && D) D = D.replace(/\.[\d.]+/, ".x");
            else if (/\bXbox\b/i.test(F))
                ("Xbox 360" == F && (V = null), "Xbox 360" == F && /\bIEMobile\b/.test(e) && R.unshift("mobile mode"));
            else if (
                (/^(?:Chrome|IE|Opera)$/.test(N) || (N && !F && !/Browser|Mobi/.test(N))) &&
                ("Windows CE" == V || /Mobi/i.test(e))
            )
                N += " Mobile";
            else if ("IE" == N && I)
                try {
                    null === s.external && R.unshift("platform preview");
                } catch (e) {
                    R.unshift("embedded");
                }
            else
                (/\bBlackBerry\b/.test(F) || /\bBB10\b/.test(e)) &&
                (a = (RegExp(F.replace(/ +/g, " *") + "/([.\\d]+)", "i").exec(e) || 0)[1] || D)
                    ? ((V =
                          ((a = [a, /BB10/.test(e)])[1] ? ((F = null), (j = "BlackBerry")) : "Device Software") +
                          " " +
                          a[0]),
                      (D = null))
                    : this != p &&
                      "Wii" != F &&
                      ((I && k) ||
                          (/Opera/.test(N) && /\b(?:MSIE|Firefox)\b/i.test(e)) ||
                          ("Firefox" == N && /\bOS X (?:\d+\.){2,}/.test(V)) ||
                          ("IE" == N &&
                              ((V && !/^Win/.test(V) && D > 5.5) ||
                                  (/\bWindows XP\b/.test(V) && D > 8) ||
                                  (8 == D && !/\bTrident\b/.test(e))))) &&
                      !l.test((a = b.call(p, e.replace(l, "") + ";"))) &&
                      a.name &&
                      ((a = "ing as " + a.name + ((a = a.version) ? " " + a : "")),
                      l.test(N)
                          ? (/\bIE\b/.test(a) && "Mac OS" == V && (V = null), (a = "identify" + a))
                          : ((a = "mask" + a),
                            (N = A ? h(A.replace(/([a-z])([A-Z])/g, "$1 $2")) : "Opera"),
                            /\bIE\b/.test(a) && (V = null),
                            I || (D = null)),
                      (L = ["Presto"]),
                      R.push(a));
            ((a = (/\bAppleWebKit\/([\d.]+\+?)/i.exec(e) || 0)[1]) &&
                ((a = [parseFloat(a.replace(/\.(\d)$/, ".0$1")), a]),
                "Safari" == N && "+" == a[1].slice(-1)
                    ? ((N = "WebKit Nightly"), (O = "alpha"), (D = a[1].slice(0, -1)))
                    : (D == a[1] || D == (a[2] = (/\bSafari\/([\d.]+\+?)/i.exec(e) || 0)[1])) && (D = null),
                (a[1] = (/\b(?:Headless)?Chrome\/([\d.]+)/i.exec(e) || 0)[1]),
                537.36 == a[0] && 537.36 == a[2] && parseFloat(a[1]) >= 28 && "WebKit" == L && (L = ["Blink"]),
                I && (_ || a[1])
                    ? (L && (L[1] = "like Chrome"),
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
                                                                            : "Blink" != L
                                                                              ? "27"
                                                                              : "28")))
                    : (L && (L[1] = "like Safari"),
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
                L && (L[1] += " " + (a += "number" == typeof a ? ".x" : /[.+]/.test(a) ? "" : "+")),
                "Safari" == N && (!D || parseInt(D) > 45)
                    ? (D = a)
                    : "Chrome" == N && /\bHeadlessChrome/i.test(e) && R.unshift("headless")),
                "Opera" == N && (a = /\bzbov|zvav$/.exec(V))
                    ? ((N += " "),
                      R.unshift("desktop mode"),
                      "zvav" == a ? ((N += "Mini"), (D = null)) : (N += "Mobile"),
                      (V = V.replace(RegExp(" *" + a + "$"), "")))
                    : "Safari" == N && /\bChrome\b/.exec(L && L[1])
                      ? (R.unshift("desktop mode"),
                        (N = "Chrome Mobile"),
                        (D = null),
                        /\bOS X\b/.test(V) ? ((j = "Apple"), (V = "iOS 4.3+")) : (V = null))
                      : /\bSRWare Iron\b/.test(N) && !D && (D = U("Chrome")),
                D &&
                    0 == D.indexOf((a = /[\d.]+$/.exec(V))) &&
                    e.indexOf("/" + a + "-") > -1 &&
                    (V = v(V.replace(a, ""))),
                V &&
                    -1 != V.indexOf(N) &&
                    !RegExp(N + " OS").test(V) &&
                    (V = V.replace(RegExp(" *" + g(N) + " *"), "")),
                L &&
                    !/\b(?:Avant|Nook)\b/.test(N) &&
                    (/Browser|Lunascape|Maxthon/.test(N) ||
                        ("Safari" != N && /^iOS/.test(V) && /\bSafari\b/.test(L[1])) ||
                        (/^(?:Adobe|Arora|Breach|Midori|Opera|Phantom|Rekonq|Rock|Samsung Internet|Sleipnir|SRWare Iron|Vivaldi|Web)/.test(
                            N,
                        ) &&
                            L[1])) &&
                    (a = L[L.length - 1]) &&
                    R.push(a),
                R.length && (R = ["(" + R.join("; ") + ")"]),
                j && F && 0 > F.indexOf(j) && R.push("on " + j),
                F && R.push((/^on /.test(R[R.length - 1]) ? "" : "on ") + F),
                V &&
                    ((o = (a = / ([\d.+]+)$/.exec(V)) && "/" == V.charAt(V.length - a[0].length - 1)),
                    (V = {
                        architecture: 32,
                        family: a && !o ? V.replace(a[0], "") : V,
                        version: a ? a[1] : null,
                        toString: function () {
                            var e = this.version;
                            return this.family + (e && !o ? " " + e : "") + (64 == this.architecture ? " 64-bit" : "");
                        },
                    })),
                (a = /\b(?:AMD|IA|Win|WOW|x86_|x)64\b/i.exec(M)) && !/\bi686\b/i.test(M)
                    ? (V && ((V.architecture = 64), (V.family = V.family.replace(RegExp(" *" + a), ""))),
                      N &&
                          (/\bWOW64\b/i.test(e) ||
                              (I && /\w(?:86|32)$/.test(c.cpuClass || c.platform) && !/\bWin64; x64\b/i.test(e))) &&
                          R.unshift("32-bit"))
                    : V && /^OS X/.test(V.family) && "Chrome" == N && parseFloat(D) >= 39 && (V.architecture = 64),
                e || (e = null));
            var $ = {};
            return (
                ($.description = e),
                ($.layout = L && L[0]),
                ($.manufacturer = j),
                ($.name = N),
                ($.prerelease = O),
                ($.product = F),
                ($.ua = e),
                ($.version = N && D),
                ($.os = V || {
                    architecture: null,
                    family: null,
                    version: null,
                    toString: function () {
                        return "null";
                    },
                }),
                ($.parse = b),
                ($.toString = function () {
                    return this.description || "";
                }),
                $.version && R.unshift(D),
                $.name && R.unshift(N),
                V &&
                    N &&
                    !(V == String(V).split(" ")[0] && (V == N.split(" ")[0] || F)) &&
                    R.push(F ? "(" + V + ")" : "on " + V),
                R.length && ($.description = R.join(" ")),
                $
            );
        }
        var _ = b();
        "function" == typeof define && "object" == typeof define.amd && define.amd
            ? ((i.platform = _),
              define(function () {
                  return _;
              }))
            : a && o
              ? p(_, function (e, t) {
                    a[t] = e;
                })
              : (i.platform = _);
    }.call(this));
