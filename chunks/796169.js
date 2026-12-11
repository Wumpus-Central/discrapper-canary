n.d(t, { Z7: () => p, by: () => m, ev: () => g });
var i = n(477900);
n(582128);
var r = n(192308),
    a = n(77729),
    s = n(91242),
    l = n(995802),
    o = n(673953),
    d = n(46653),
    c = n(723702);
let u = (0, n(945810).mj)({
    name: "2026-10-conjure-clips-library",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var _ = n(165610),
    E = n(258576),
    A = n(146587);
let f = new WeakMap(),
    h = new WeakSet(),
    I = d.default.getId();
function p(e) {
    let { iframeId: t } = (0, l.Ay)(e);
    if (!u.getConfig({ location: "conjureLocalClips" }).enabled) return "permission_denied";
    if (!(0, c.xl)() || a.A.clips?.getClipProtocolURLFromPath == null) return "unsupported";
    let n = d.default.getId();
    if (null == n) return "permission_denied";
    let i = f.get(e);
    return i?.userId === n && i.iframeId === t ? i.status : "permission_required";
}
function m(e) {
    try {
        return "ok" === p(e);
    } catch {
        return !1;
    }
}
async function g(e, t) {
    let a = p(e);
    if ("permission_required" !== a || h.has(e)) return { status: a };
    let { frame: c, iframeId: u } = (0, l.Ay)(e),
        I = d.default.getId(),
        m = f,
        g = (0, o.C6)(u);
    if (
        null == I ||
        null == g ||
        t.aborted ||
        !s.A.isFrameVisible(c.id) ||
        c.data.layoutMode === _.y0.PIP ||
        null == e.application.name
    )
        return { status: a };
    h.add(e);
    try {
        let a = await (async function (e, t, a) {
                let { promise: s, resolve: l } = Promise.withResolvers(),
                    o = null,
                    d = `conjure-local-clips-${e.id}`;
                function c() {
                    ((0, r.Oo)(d, a), l(null));
                }
                t.addEventListener("abort", c, { once: !0 });
                try {
                    (await (0, r.mM)(
                        async () => {
                            let { default: t } = await Promise.all([n.e(159244), n.e(499941), n.e(625460)]).then(
                                n.bind(n, 258655),
                            );
                            return (n) =>
                                (0, i.jsx)(t, {
                                    ...n,
                                    appName: e.application.name ?? "",
                                    permissions: [],
                                    description: A.intl.string(E.default.nlNLcm),
                                    onDecide: (e) => {
                                        o = e;
                                    },
                                });
                        },
                        { modalKey: d, contextKey: a, onCloseCallback: () => l(o) },
                    ),
                        t.aborted && c());
                } catch {
                    c();
                }
                let u = await s;
                return (t.removeEventListener("abort", c), t.aborted ? "aborted" : u);
            })(e, t, g),
            s = (0, l.Ay)(e);
        if ("aborted" === a || f !== m || d.default.getId() !== I || s.iframeId !== u)
            return { status: "permission_denied" };
        if (null == a) return { status: "permission_required" };
        return (f.set(e, { userId: I, iframeId: u, status: a ? "ok" : "permission_denied" }), { status: p(e) });
    } finally {
        h.delete(e);
    }
}
d.default.addChangeListener(() => {
    let e = d.default.getId();
    e !== I && ((I = e), (f = new WeakMap()));
});
