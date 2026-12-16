var r = s(855986),
    l = s(260498),
    i = s(313537),
    n = s(615890),
    a = s(258576),
    d = s(146587);
s.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, n.U)(() => (0, i.cR)(e).filter((e) => l.Ay.isRailProject(e)), [e]);
            return {
                participating: t,
                shared: (0, n.U)(() => (0, i.cR)(e).filter((e) => !l.Ay.isRailProject(e)), [e]),
                fetchState: (0, r.bG)([l.Ay], () => l.Ay.getGuildProjectsFetchState(e), [e]),
            };
        },
        x: function (e, t) {
            return null == e
                ? d.intl.string(a.default.w9wAEy)
                : null != t && "" !== t
                  ? d.intl.formatToPlainString(a.default["VwhCK/"], { server: t })
                  : d.intl.string(a.default.edgGBJ);
        },
    },
);
