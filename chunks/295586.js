l(321073);
var r = l(73153),
    o = l(350172),
    n = l(730202),
    u = l(540737),
    c = l(821925);
let s = new Set(),
    i = new Set(),
    f = null,
    a = null,
    d = !1,
    h = !1;
function S(e) {
    let t = [];
    for (let l = 0; l < e.length; l += 100) t.push(e.slice(l, l + 100));
    return t;
}
function p() {
    f = null;
    let e = [...s];
    for (let t of (s.clear(), S(e))) (0, u.tu)({ skuIds: t });
}
function g() {
    a = null;
    let e = [...i],
        t = d,
        l = h;
    for (let r of (i.clear(), (d = !1), (h = !1), S(e)))
        (0, o._v)({
            collectionIds: r,
            includeUnpublishedCollections: t,
            includeUnpublishedProducts: t,
            includePricing: l,
        });
}
let m = {
    requestProducts(e) {
        for (let t of e) "" !== t && "loading" !== c.A.getFetchStateForSku(t) && s.add(t);
        s.size > 0 && null == f && (f = setTimeout(p, 32));
    },
    requestCollections(e) {
        let { includeUnpublished: t = !1, includePricing: l = !1 } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        for (let t of e) {
            let e = "loading" === n.A.getFetchState(t) && (!l || n.A.hasPricingCoverage(t));
            "" === t || e || i.add(t);
        }
        (t && (d = !0), l && (h = !0), i.size > 0 && null == a && (a = setTimeout(g, 32)));
    },
    reset() {
        (s.clear(),
            i.clear(),
            (d = !1),
            (h = !1),
            null != f && (clearTimeout(f), (f = null)),
            null != a && (clearTimeout(a), (a = null)));
    },
};
(r.h.subscribe("LOGOUT", m.reset), l.d(t, {}, { p: m }));
