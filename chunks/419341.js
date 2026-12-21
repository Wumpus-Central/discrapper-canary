var n = i(777480),
    l = i(855986),
    s = i(107563),
    a = i(994500),
    r = i(851767),
    d = i(570287);
i.d(
    e,
    {},
    {
        A: function (t) {
            let e = (0, d.A)(t.id);
            return (0, l.bG)(
                [r.A, s.A, a.A],
                () => {
                    let i = r.A.getFirstWishlistId(t.id);
                    if (null == i) return !1;
                    let l = r.A.getWishlistSettings(t.id, i),
                        d = l?.visibility === n.a.PUBLIC,
                        o = s.A.getWishlistItems(i).length > 0,
                        u = !1 === t.nsfwAllowed,
                        c = u && a.A.isFriend(t.id);
                    return o && d && e && (!u || c);
                },
                [t, e],
            );
        },
    },
);
