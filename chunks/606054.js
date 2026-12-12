var n = e(582128),
    t = e(855986),
    i = e(499466),
    r = e(233470),
    c = e(260498),
    o = e(200391);
e.d(
    u,
    {},
    {
        A: function (l, u, e) {
            let s = (0, i.m0)({ guildId: u ?? void 0, location: "ConjureAppHoverCard" }) && null != u;
            n.useEffect(() => {
                e && null != l && (0, r.tF)([l]);
            }, [e, l]);
            let { project: d, isUnavailable: a } = (0, t.cf)(
                    [c.Ay],
                    () => ({
                        project: null != l ? (c.Ay.getProject(l) ?? null) : null,
                        isUnavailable: null != l && (0, r.su)(l),
                    }),
                    [l],
                ),
                p = (0, o.A)(l);
            return n.useMemo(
                () => ({
                    project: d,
                    remixProject: s && !p && null != d && (0, c.H_)(d) ? d : null,
                    editProject: null != d && (0, c.PV)(d) ? d : null,
                    isSettled: null == l || null != d || a,
                }),
                [d, s, p, l, a],
            );
        },
    },
);
