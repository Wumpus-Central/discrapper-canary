var r = u(780788),
    e = u(372058),
    i = u(659674),
    l = u(581619);
u.d(
    t,
    {},
    {
        c_: function (n, t) {
            let { onlyLinkContent: u, stripGameServerShareLinks: i } = t;
            return (
                (!!u && null != (0, r.ts)(n)) ||
                (u && null != (0, r.Db)(n) ? (0, e.bz)("redundant_link") : i && null != (0, r.$9)(n))
            );
        },
        dn: function (n, t) {
            let u = 0;
            for (let r of n) {
                if (!t(r)) return { linkCount: u, onlyLinks: !1 };
                u += 1;
            }
            return { linkCount: u, onlyLinks: !0 };
        },
        iz: function (n) {
            let { linkCount: t, onlyLinks: u } = n;
            return u && 1 === t;
        },
        k5: function (n) {
            if (1 !== n.length) return !1;
            let t = n[0];
            return l.h5.has(t.type) && (0, i.NV)(t);
        },
        tq: { linkCount: 0, onlyLinks: !1 },
    },
);
