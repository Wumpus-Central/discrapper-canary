var l = n(582128),
    r = n(855986),
    i = n(287809),
    a = n(596556),
    s = n(233470),
    u = n(260498),
    o = n(661106);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    project: t,
                    unavailable: n,
                    creating: c,
                } = (0, r.cf)(
                    [u.Ay],
                    () => ({ project: u.Ay.getProject(e), unavailable: (0, s.su)(e), creating: (0, o.Du)(e) }),
                    [e],
                ),
                d = null == t && !c;
            l.useEffect(() => {
                d && (0, s.tF)([e]);
            }, [d, e]);
            let f = (0, r.bG)([a.Ay, i.default], () => a.Ay.isAccessRefused(e, i.default.getCurrentUser()?.id), [e]),
                [m, h] = l.useState(!1),
                g = f || (m && null == t);
            return (g !== m && h(g), { project: t, settled: null != t || n, accessRefused: g });
        },
    },
);
