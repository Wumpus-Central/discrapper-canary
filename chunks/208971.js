var i = n(582128),
    r = n(855986),
    a = n(49491),
    s = n(311043),
    l = n(454908),
    o = n(287809),
    d = n(240248),
    u = n(827669),
    c = n(146587);
n.d(
    t,
    {},
    {
        G: function (e) {
            let t = i.useMemo(() => (0, u.EZ)(e ?? ""), [e]);
            return (
                (0, l.x)(t),
                (0, r.bG)(
                    [s.A, o.default],
                    () => {
                        if ((0, d.uJ)(e) || 0 === t.length) return e;
                        let n = o.default.getCurrentUser()?.nsfwAllowed;
                        return e.replace(u.Dx, (e, t) => {
                            let i = s.A.getGame(t);
                            return (0, a.b)(i, n)
                                ? c.intl.string(c.t["11pdXZ"])
                                : (i?.name ?? c.intl.string(c.t["11pdXZ"]));
                        });
                    },
                    [e, t],
                )
            );
        },
    },
);
