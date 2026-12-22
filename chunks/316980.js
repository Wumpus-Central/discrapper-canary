t.d(e, { A: () => d });
var u = t(582128),
    n = t(11044),
    r = t(855986),
    i = t(499466),
    s = t(233470),
    o = t(260498),
    c = t(200391),
    a = t(631030);
function d(l, e, t) {
    let {
            project: d,
            remixProject: p,
            editProject: A,
            isSettled: f,
        } = (function (l, e, t) {
            let n = (0, i.m0)({ guildId: e ?? void 0, location: "ConjureAppHoverCard" }) && null != e;
            u.useEffect(() => {
                t && null != l && (0, s.tF)([l]);
            }, [t, l]);
            let { project: a, isUnavailable: d } = (0, r.cf)(
                    [o.Ay],
                    () => ({
                        project: null != l ? (o.Ay.getProject(l) ?? null) : null,
                        isUnavailable: null != l && (0, s.su)(l),
                    }),
                    [l],
                ),
                p = (0, c.A)(l);
            return u.useMemo(
                () => ({
                    project: a,
                    remixProject: n && !p && null != a && (0, o.H_)(a) ? a : null,
                    editProject: null != a && (0, o.PV)(a) ? a : null,
                    isSettled: null == l || null != a || d,
                }),
                [a, n, p, l, d],
            );
        })(l?.conjureProjectId ?? null, e, t),
        { owner: j, isSettled: b } = (0, a.A)(d, t),
        h = j?.getAvatarURL(e, 32);
    return (
        u.useEffect(() => {
            t && "string" == typeof h && (0, n.N)(h);
        }, [t, h]),
        u.useMemo(
            () => ({ creator: j, project: d, remixProject: p, editProject: A, isSettled: null != l && f && b }),
            [j, d, p, A, l, f, b],
        )
    );
}
