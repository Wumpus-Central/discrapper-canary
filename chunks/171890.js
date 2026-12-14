(t.d(n, { F: () => r, E: () => u }), t(938796));
var e = t(951178);
function u(l, n) {
    return (0, e.XE)(l) ? "public" : null == n ? null : n ? "link" : "collaborators";
}
function r(l, n, t) {
    let u = (function (l, n) {
        let { flags: t } = l;
        return null == t ? null : n ? t | e.Zh.PUBLIC : t & ~e.Zh.PUBLIC;
    })(l, "public" === t);
    if (null == u) return null;
    let r = {};
    return (
        u !== l.flags && (r.flags = u),
        "link" === t && !0 !== n && (r.share_links_enabled = !0),
        "collaborators" === t && !1 !== n && (r.share_links_enabled = !1),
        r
    );
}
