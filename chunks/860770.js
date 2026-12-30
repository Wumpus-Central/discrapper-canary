var s = l(582128),
    t = l(855986),
    r = l(711014),
    i = l(287809),
    a = l(245179),
    u = l(874421),
    d = l(886540),
    o = l(277867),
    c = l(281091),
    x = l(260498),
    j = l(218866),
    m = l(243065);
function p() {
    return x.Ay.getRailProjects();
}
function h(e) {
    return (0, t.yK)(
        [a.A],
        () =>
            e.map((e) => {
                let n = (0, d.Ji)(a.A.getMessages(e.id));
                return (0, o.kN)({
                    project: e,
                    turnStartedAt: null != n ? (0, u.S)(n) : null,
                    finishedAt: a.A.getFinishedAt(e.id),
                });
            }),
        [e],
    );
}
l.d(
    n,
    {},
    {
        Ay: function (e) {
            let n = (0, c.U)(p),
                l = h(n),
                a = (0, t.yK)([r.Ay], () => r.Ay.getFlattenedGuildIds()),
                u = (0, t.bG)([i.default], () => i.default.getCurrentUser()?.id);
            return s.useMemo(() => {
                let s = new Map();
                return (
                    n.forEach((e, n) => {
                        s.set(e.id, l[n] ?? 0);
                    }),
                    { ...(0, m.u)((0, j.Z)(n, e), a, u, (e) => s.get(e.id) ?? 0), hasProjects: n.length > 0 }
                );
            }, [n, l, a, u, e]);
        },
        EU: h,
        _0: p,
    },
);
