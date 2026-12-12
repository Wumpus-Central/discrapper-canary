var n = r(855986),
    l = r(260498),
    a = r(313537),
    s = r(615890),
    i = r(258576),
    o = r(146587);
r.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, s.U)(() => (0, a.cR)(e).filter((e) => l.Ay.isRailProject(e)), [e]);
            return {
                participating: t,
                shared: (0, s.U)(() => (0, a.cR)(e).filter((e) => !l.Ay.isRailProject(e)), [e]),
                fetchState: (0, n.bG)([l.Ay], () => l.Ay.getGuildProjectsFetchState(e), [e]),
            };
        },
        x: function (e, t) {
            return null == e
                ? o.intl.string(i.default.w9wAEy)
                : null != t && "" !== t
                  ? o.intl.formatToPlainString(i.default["VwhCK/"], { server: t })
                  : o.intl.string(i.default.edgGBJ);
        },
    },
);
