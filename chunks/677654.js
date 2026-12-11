r.d(t, { C: () => y, Y: () => v });
let n = new Set(["Arab", "Syrc", "Samr", "Mand", "Thaa", "Mend", "Nkoo", "Adlm", "Rohg", "Hebr"]),
    i = new Set([
        "ae",
        "ar",
        "arc",
        "bcc",
        "bqi",
        "ckb",
        "dv",
        "fa",
        "glk",
        "he",
        "ku",
        "mzn",
        "nqo",
        "pnb",
        "ps",
        "sd",
        "ug",
        "ur",
        "yi",
    ]);
function a(e) {
    if (Intl.Locale) {
        let t = new Intl.Locale(e).maximize(),
            r = "function" == typeof t.getTextInfo ? t.getTextInfo() : t.textInfo;
        if (r) return "rtl" === r.direction;
        if (t.script) return n.has(t.script);
    }
    let t = e.split("-")[0];
    return i.has(t);
}
var o = r(922446),
    s = r(582128);
let l = Symbol.for("react-aria.i18n.locale");
function u() {
    let e =
        ("u" > typeof window && window[l]) ||
        ("u" > typeof navigator && (navigator.language || navigator.userLanguage)) ||
        "en-US";
    try {
        Intl.DateTimeFormat.supportedLocalesOf([e]);
    } catch {
        e = "en-US";
    }
    return { locale: e, direction: a(e) ? "rtl" : "ltr" };
}
let c = u(),
    d = new Set();
function f() {
    for (let e of ((c = u()), d)) e(c);
}
function h() {
    let e = (0, o.wR)(),
        [t, r] = (0, s.useState)(c);
    return ((0, s.useEffect)(
        () => (
            0 === d.size && window.addEventListener("languagechange", f),
            d.add(r),
            () => {
                (d.delete(r), 0 === d.size && window.removeEventListener("languagechange", f));
            }
        ),
        [],
    ),
    e)
        ? { locale: ("u" > typeof window && window[l]) || "en-US", direction: "ltr" }
        : t;
}
let p = s.createContext(null);
function m(e) {
    let { locale: t, children: r } = e,
        n = s.useMemo(() => ({ locale: t, direction: a(t) ? "rtl" : "ltr" }), [t]);
    return s.createElement(p.Provider, { value: n }, r);
}
function g(e) {
    let { children: t } = e,
        r = h();
    return s.createElement(p.Provider, { value: r }, t);
}
function y(e) {
    let { locale: t, children: r } = e;
    return t ? s.createElement(m, { locale: t, children: r }) : s.createElement(g, { children: r });
}
function v() {
    let e = h();
    return (0, s.useContext)(p) || e;
}
