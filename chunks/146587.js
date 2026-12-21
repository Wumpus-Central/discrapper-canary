(n.r(t),
    n.d(t, {
        getAvailableLocales: () => _.Be,
        getLanguages: () => _.kG,
        getSystemLocale: () => I,
        initialLocale: () => m,
        international: () => h,
        intl: () => g,
        systemLocale: () => p,
        t: () => c,
        useSyncMessages: () => T,
    }));
var i = n(477900),
    r = n(582128),
    a = n(724285),
    s = n(478676),
    l = n.n(s),
    o = n(317277),
    d = n(545919),
    u = n(198588);
let c = (0, a.chainMessagesObjects)(o.A, (0, a.chainMessagesObjects)(d.A, u.A));
var _ = n(226536);
let { createLoader: E } = n(724285),
    f = E({ "en-US": () => n.e(570197).then(n.bind(n, 846004)) }, "en-US"),
    { makeMessagesProxy: A } = n(724285),
    h = A(f);
function I(e) {
    return [
        Array.isArray(navigator.languages) ? navigator.languages[0] : null,
        navigator.language,
        navigator.browserLanguage,
        navigator.userLanguage,
        e,
    ].find((e) => null != e && "" !== e);
}
let p = I("en-US"),
    m = (0, _.kt)(p, "en-US"),
    g = new a.IntlManager({ initialLocale: m, defaultLocale: "en-US" }).withFormatters({
        format: (0, a.makeReactFormatter)({
            $i: (e, t) => (0, i.jsx)("em", { children: e }, t),
            $b: (e, t) => (0, i.jsx)("strong", { children: e }, t),
            $del: (e, t) => (0, i.jsx)("del", { children: e }, t),
            $p: (e, t) => (0, i.jsx)("p", { children: e }, t),
            $code: (e, t) => (0, i.jsx)("code", { children: e }, t),
            $link: (e, t, i) => {
                let [a] = i,
                    { Anchor: s } = n(28863),
                    o = {};
                switch (typeof a) {
                    case "string":
                        o.href = l().sanitizeUrl(a);
                        break;
                    case "function":
                    default:
                        o.onClick = a;
                        break;
                    case "object":
                        if (null == a) break;
                        ((o.onClick = a.onClick ?? a), (o.onContextMenu = a.onContextMenu));
                }
                return (0, r.createElement)(s, { ...o, key: t }, e);
            },
        }),
        formatToPlainString: a.stringFormatter,
        formatToMarkdownString: a.markdownFormatter,
        formatToParts: a.astFormatter,
    });
function T(e) {
    return (0, _.tp)(e, g);
}
