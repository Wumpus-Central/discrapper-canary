(n.d(t, { Ay: () => c, I_: () => d, X7: () => u }), n(323874), n(14289), n(35956));
var i = n(214958),
    r = n.n(i),
    a = n(115560);
let s = () => "",
    l = (s = n(539002).A),
    o = "https://discordapp.onelink.me";
function d() {
    return (0, a.A)();
}
function u(e) {
    if (!e.startsWith(o)) return null;
    try {
        let t = new URL(e).searchParams,
            n = t.get("deep_link_value");
        if (null == n) return null;
        let i = decodeURIComponent(n),
            r = new URL(i).searchParams,
            a = { utmSource: t.get("pid") ?? void 0 };
        for (let [e, t] of r.entries()) a[e] = t;
        return a;
    } catch {
        return null;
    }
}
function c(e, t) {
    let n,
        i,
        a,
        { utmSource: s, androidFallbackLink: d, iosFallbackLink: u, ...c } = t,
        _ = new URL(e);
    for (let e in c) {
        let t = c[e];
        null != t && _.searchParams.set(e, t);
    }
    let E = encodeURIComponent(_.toString()),
        f = encodeURIComponent(`discord://app/open#${_.toString()}`),
        A = encodeURIComponent(l()),
        h = ((n = RegExp("(WebView|(iPhone|iPod|iPad)(?!.*Safari/))", "ig")),
        (i = r()?.ua?.match(n) != null),
        (a = r()?.name === "Safari" && !i),
        r()?.os?.family !== "iOS" || a)
            ? "true"
            : "false",
        I = null != d ? encodeURIComponent(d) : null,
        p = null != u ? encodeURIComponent(u) : null,
        m = `${o}/Hs5r/?deep_link_value=${E}&pid=${s}&af_force_deeplink=${h}&af_og_description=${A}&af_dp=${f}`;
    return (null != I && (m += `&af_android_url=${I}`), null != p && (m += `&af_ios_url=${p}`), m);
}
