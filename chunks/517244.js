(a(134528), a(947204));
var n = a(519325);
let p = new Map(),
    r = new Map();
function s(e, t) {
    let a = r.get(e);
    null != a && a.source !== t && Date.now() - a.at < 3e4
        ? r.delete(e)
        : (r.set(e, { source: t, at: Date.now() }), n.A.reloadAppFrames(e, { excludeLiveOverlay: !0 }));
}
a.d(
    t,
    {},
    {
        k: function (e) {
            s(e, "deploy");
        },
        p: function (e, t) {
            return p.get(e) !== t && (p.set(e, t), s(e, "frame"), !0);
        },
    },
);
