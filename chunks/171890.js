(t.d(n, { F: () => a, E: () => u }), t(938796));
var e = t(951178);
function u(l, n) {
    return (0, e.XE)(l) ? "public" : null == n ? null : n ? "link" : "collaborators";
}
function a(l, n, t) {
    let u = (function (l, n) {
        let { flags: t } = l;
        return null == t ? null : n ? t | e.Zh.PUBLIC : t & ~e.Zh.PUBLIC;
    })(l, "public" === t);
    if (null == u) return null;
    let a = {};
    return (
        u !== l.flags && (a.flags = u),
        "link" === t && !0 !== n && (a.share_links_enabled = !0),
        "collaborators" === t && !1 !== n && (a.share_links_enabled = !1),
        a
    );
}
