var r = n(582128),
    u = n(855986),
    l = n(711014),
    i = n(287809),
    d = n(179509),
    s = n(874421),
    o = n(886540),
    a = n(277867),
    g = n(281091),
    f = n(260498),
    p = n(218866),
    c = n(243065);
function h() {
    return f.Ay.getRailProjects();
}
function A(e) {
    return (0, u.yK)(
        [d.A],
        () =>
            e.map((e) => {
                let t = (0, o.Ji)(d.A.getMessages(e.id));
                return (0, a.kN)({
                    project: e,
                    turnStartedAt: null != t ? (0, s.S)(t) : null,
                    finishedAt: d.A.getFinishedAt(e.id),
                });
            }),
        [e],
    );
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let t = (0, g.U)(h),
                n = A(t),
                d = (0, u.yK)([l.Ay], () => l.Ay.getFlattenedGuildIds()),
                s = (0, u.bG)([i.default], () => i.default.getCurrentUser()?.id);
            return r.useMemo(() => {
                let r = new Map();
                return (
                    t.forEach((e, t) => {
                        r.set(e.id, n[t] ?? 0);
                    }),
                    { ...(0, c.u)((0, p.Z)(t, e), d, s, (e) => r.get(e.id) ?? 0), hasProjects: t.length > 0 }
                );
            }, [t, n, d, s, e]);
        },
        EU: A,
        _0: h,
    },
);
