e(938796);
var r = e(951178),
    t = e(149754);
e.d(
    n,
    {},
    {
        E: function (l, n) {
            return (0, r.XE)(l) ? "public" : null == n ? null : n ? "link" : "collaborators";
        },
        F: function (l, n, e) {
            let r = (0, t.i)(l, "public" === e);
            if (null == r) return null;
            let a = {};
            return (
                r !== l.flags && (a.flags = r),
                "link" === e && !0 !== n && (a.share_links_enabled = !0),
                "collaborators" === e && !1 !== n && (a.share_links_enabled = !1),
                a
            );
        },
    },
);
