var l = n(582128),
    r = n(855986),
    i = n(2177),
    a = n(233470),
    s = n(260498),
    o = n(661106);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    project: t,
                    unavailable: n,
                    creating: u,
                } = (0, r.cf)(
                    [s.Ay],
                    () => ({ project: s.Ay.getProject(e), unavailable: (0, a.su)(e), creating: (0, o.Du)(e) }),
                    [e],
                ),
                c = null == t && !u;
            l.useEffect(() => {
                c && (0, a.tF)([e]);
            }, [c, e]);
            let d = (0, i.A)(e),
                [f, m] = l.useState(!1),
                h = d || (f && null == t);
            return (h !== f && m(h), { project: t, settled: null != t || n, accessRefused: h });
        },
    },
);
