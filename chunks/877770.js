e(938796);
var t = e(951178),
    r = e(149754);
e.d(
    n,
    {},
    {
        E: function (l, n) {
            return (0, t.XE)(l) ? "public" : null == n ? null : n ? "link" : "collaborators";
        },
        F: function (l, n, e) {
            let t = (0, r.i)(l, "public" === e);
            if (null == t) return null;
            let a = {};
            return (
                t !== l.flags && (a.flags = t),
                "link" === e && !0 !== n && (a.share_links_enabled = !0),
                "collaborators" === e && !1 !== n && (a.share_links_enabled = !1),
                a
            );
        },
    },
);
