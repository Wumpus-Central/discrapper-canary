var n = i(582128),
    r = i(855986),
    a = i(617617),
    d = i(711014),
    l = i(287809),
    s = i(277867),
    u = i(281091),
    o = i(260498),
    f = i(189714),
    c = i(218866),
    p = i(738601),
    h = i(352571),
    g = i(313537),
    w = i(243065),
    m = i(860770);
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, u.U)(m._0),
                i = (0, h.A)(t, null),
                A = (0, m.EU)(t),
                M = (0, r.yK)(p.Nl, () => t.map((e) => (0, p.Uf)(e.id)), [t]),
                y = (0, r.yK)(
                    [o.Ay, a.A],
                    () => t.map((e) => o.Ay.isProjectDeleting(e.id) || (0, f.j)(a.A.settings, e.id)),
                    [t],
                ),
                D = (0, r.yK)([d.Ay], () => d.Ay.getFlattenedGuildIds()),
                E = (0, r.bG)([l.default], () => l.default.getCurrentUser()?.id),
                [b, k] = n.useState(Date.now);
            return (
                n.useEffect(() => {
                    let e = Date.now(),
                        t = 1 / 0;
                    for (let e of A) {
                        if (e <= 0) continue;
                        let i = e + 864e5;
                        i > b && i < t && (t = i);
                    }
                    if (!Number.isFinite(t)) return;
                    let i = setTimeout(() => k(Date.now()), Math.max(0, t - e));
                    return () => clearTimeout(i);
                }, [A, b]),
                n.useMemo(() => {
                    let n = new Set(new Set(i.map((e) => e.id))),
                        r = new Map(),
                        a = new Map();
                    t.forEach((e, t) => {
                        let i = A[t] ?? 0;
                        (a.set(e.id, i),
                            r.set(e.id, M[t] ?? s.Mr.IDLE),
                            !0 !== y[t] && i > 0 && b - i < 864e5 && n.add(e.id));
                    });
                    let d = (0, c.Z)(t, e),
                        l = new Map();
                    for (let e of d) {
                        let t = (0, g.fL)(e);
                        if (null == t) continue;
                        let i = a.get(e.id) ?? 0;
                        i > (l.get(t) ?? 0) && l.set(t, i);
                    }
                    return {
                        active: d
                            .filter((e) => n.has(e.id))
                            .sort((e, t) => (r.get(e.id) ?? s.Mr.IDLE) - (r.get(t.id) ?? s.Mr.IDLE)),
                        ...(0, w.u)(
                            d.filter((e) => !n.has(e.id)),
                            D,
                            E,
                            (e) => a.get(e.id) ?? 0,
                            l,
                        ),
                        hasProjects: t.length > 0,
                    };
                }, [t, i, A, M, y, D, E, e, b])
            );
        },
    },
);
