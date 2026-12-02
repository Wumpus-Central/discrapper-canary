l.d(n, { A: () => c });
var t = l(582128),
    r = l(855986),
    o = l(11044),
    a = l(287809),
    s = l(503275),
    u = l(499466),
    i = l(233470),
    d = l(260498);
function c(e, n, l) {
    let {
            project: c,
            remixProject: v,
            editProject: m,
            isSettled: f,
        } = (function (e, n, l) {
            let o = (0, u.m0)({ guildId: n ?? void 0, location: "ConjureAppHoverCard" }) && null != n;
            t.useEffect(() => {
                l && null != e && (0, i.tF)([e]);
            }, [l, e]);
            let { project: a, isUnavailable: s } = (0, r.cf)(
                [d.Ay],
                () => ({
                    project: null != e ? (d.Ay.getProject(e) ?? null) : null,
                    isUnavailable: null != e && (0, i.su)(e),
                }),
                [e],
            );
            return t.useMemo(
                () => ({
                    project: a,
                    remixProject: o && null != a && (0, d.H_)(a) ? a : null,
                    editProject: null != a && (0, d.PV)(a) ? a : null,
                    isSettled: null == e || null != a || s,
                }),
                [a, o, e, s],
            );
        })(e?.conjureProjectId ?? null, n, l),
        j = c?.owner_user_id ?? null,
        [g, x] = t.useState(null);
    t.useEffect(() => {
        if (!l || null == j) return;
        let e = !0;
        return (
            !(async function (n) {
                (await (0, s.Y_)(n), e && null == a.default.getUser(n) && x(n));
            })(j),
            () => {
                e = !1;
            }
        );
    }, [l, j]);
    let p = (0, r.bG)([a.default], () => (null != j ? (a.default.getUser(j) ?? null) : null), [j]),
        h = p?.getAvatarURL(n, 32);
    return (
        t.useEffect(() => {
            l && null != h && (0, o.N)(h);
        }, [l, h]),
        t.useMemo(
            () => ({
                creator: p,
                remixProject: v,
                editProject: m,
                isSettled: null != e && f && (null == j || null != p || g === j),
            }),
            [p, v, m, e, f, j, g],
        )
    );
}
