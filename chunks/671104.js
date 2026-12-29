(n(323874), n(14289), n(35956));
var i = n(582128),
    r = n(91242),
    a = n(484697),
    s = n(74253),
    l = n(165610);
let o = 0;
function d(e) {
    try {
        let t = new URL(e.src).origin;
        return "" !== t && "null" !== t ? t : "*";
    } catch {
        return "*";
    }
}
function u(e) {
    let t = r.A.getFrame(e);
    return null != t && (0, l.x1)(t) && null != t.data.iframeId ? (0, a.fl)(t.data.iframeId) : null;
}
function c(e) {
    let t = e.data;
    if (null == t || "object" != typeof t || "conjure-header-overlay" !== t.type) return;
    let n = e.source;
    if (null == n || !("postMessage" in n)) return;
    let i = (0, a.lw)(n);
    if (null == i) return;
    let l = r.A.getFrameByIframeId(i);
    if (null == l) return;
    let o = (0, s.GS)(t.mode),
        d = (0, s.C5)(t.backgroundColor),
        u = (0, s.D2)(t.tone);
    (0, s.ek)(l.id, { mode: o, backgroundColor: d, tone: u });
    let c = (0, s.il)(l.id);
    null != c && _(l.id, c);
}
function _(e, t) {
    let n = {
        height: Math.max(0, Math.round(t.height)),
        top: Math.max(0, Math.round(t.top)),
        right: Math.max(0, Math.round(t.right)),
        left: Math.max(0, Math.round(t.left)),
    };
    (0, s.C3)(e, n);
    let i = u(e);
    if (i?.contentWindow != null)
        try {
            i.contentWindow.postMessage({ type: "conjure-header-insets", ...n }, d(i));
        } catch {}
}
n.d(
    t,
    {},
    {
        Kz: _,
        M6: function () {
            i.useEffect(
                () => (
                    1 === (o += 1) && window.addEventListener("message", c),
                    () => {
                        0 == (o -= 1) && window.removeEventListener("message", c);
                    }
                ),
                [],
            );
        },
        y8: function (e) {
            let t = u(e);
            if (t?.contentWindow != null)
                try {
                    t.contentWindow.postMessage({ type: "conjure-header-query" }, d(t));
                } catch {}
        },
    },
);
