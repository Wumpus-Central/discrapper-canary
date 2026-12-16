var n = i(777480),
    l = i(855986),
    s = i(107563),
    a = i(994500),
    r = i(851767),
    d = i(570287);
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, d.A)(e.id);
            return (0, l.bG)(
                [r.A, s.A, a.A],
                () => {
                    let i = r.A.getFirstWishlistId(e.id);
                    if (null == i) return !1;
                    let l = r.A.getWishlistSettings(e.id, i),
                        d = l?.visibility === n.a.PUBLIC,
                        o = s.A.getWishlistItems(i).length > 0,
                        u = !1 === e.nsfwAllowed,
                        c = u && a.A.isFriend(e.id);
                    return o && d && t && (!u || c);
                },
                [e, t],
            );
        },
    },
);
