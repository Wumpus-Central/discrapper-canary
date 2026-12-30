var n = s(855986),
    r = s(260498),
    l = s(313537),
    a = s(281091),
    i = s(215380),
    d = s(146587);
s.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, a.U)(() => (0, l.cR)(e).filter((e) => r.Ay.isRailProject(e)), [e]);
            return {
                participating: t,
                shared: (0, a.U)(() => (0, l.cR)(e).filter((e) => !r.Ay.isRailProject(e)), [e]),
                fetchState: (0, n.bG)([r.Ay], () => r.Ay.getGuildProjectsFetchState(e), [e]),
            };
        },
        x: function (e) {
            return d.intl.string(null == e ? i.default.w9wAEy : i.default.H1PSOm);
        },
    },
);
