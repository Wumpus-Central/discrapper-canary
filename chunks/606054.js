var n = e(582128),
    t = e(855986),
    i = e(499466),
    r = e(233470),
    c = e(260498);
e.d(
    u,
    {},
    {
        A: function (l, u, e) {
            let o = (0, i.m0)({ guildId: u ?? void 0, location: "ConjureAppHoverCard" }) && null != u;
            n.useEffect(() => {
                e && null != l && (0, r.tF)([l]);
            }, [e, l]);
            let { project: s, isUnavailable: d } = (0, t.cf)(
                [c.Ay],
                () => ({
                    project: null != l ? (c.Ay.getProject(l) ?? null) : null,
                    isUnavailable: null != l && (0, r.su)(l),
                }),
                [l],
            );
            return n.useMemo(
                () => ({
                    project: s,
                    remixProject: o && null != s && (0, c.H_)(s) ? s : null,
                    editProject: null != s && (0, c.PV)(s) ? s : null,
                    isSettled: null == l || null != s || d,
                }),
                [s, o, l, d],
            );
        },
    },
);
