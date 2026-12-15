var n = u(582128),
    t = u(855986),
    r = u(499466),
    i = u(233470),
    s = u(260498),
    a = u(200391);
u.d(
    e,
    {},
    {
        A: function (l, e, u) {
            let c = (0, r.m0)({ guildId: e ?? void 0, location: "ConjureAppHoverCard" }) && null != e;
            n.useEffect(() => {
                u && null != l && (0, i.tF)([l]);
            }, [u, l]);
            let { project: d, isUnavailable: o } = (0, t.cf)(
                    [s.Ay],
                    () => ({
                        project: null != l ? (s.Ay.getProject(l) ?? null) : null,
                        isUnavailable: null != l && (0, i.su)(l),
                    }),
                    [l],
                ),
                f = (0, a.A)(l);
            return n.useMemo(
                () => ({
                    project: d,
                    remixProject: c && !f && null != d && (0, s.H_)(d) ? d : null,
                    editProject: null != d && (0, s.PV)(d) ? d : null,
                    isSettled: null == l || null != d || o,
                }),
                [d, c, f, l, o],
            );
        },
    },
);
