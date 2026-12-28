t.d(l, { A: () => h });
var u = t(582128),
    n = t(11044),
    r = t(855986),
    i = t(945810),
    a = t(696451),
    o = t(71393),
    s = t(576705),
    c = t(287809),
    d = t(499466),
    p = t(233470),
    A = t(260498),
    f = t(490342),
    j = t(200391);
let v = "ConjureAppHoverCard";
var b = t(631030);
function h(e, l, t) {
    let {
            project: h,
            remixProject: g,
            editProject: k,
            isSettled: P,
        } = (function (e, l, t) {
            let n = (0, d.m0)({ guildId: l ?? void 0, location: v }) && null != l;
            u.useEffect(() => {
                t && null != e && (0, p.tF)([e]);
            }, [t, e]);
            let {
                    project: b,
                    canEdit: h,
                    isUnavailable: g,
                } = (0, r.cf)(
                    [A.Ay, o.A, a.Ay, s.A, c.default, i.Bt],
                    () => {
                        let l = null != e ? (A.Ay.getProject(e) ?? null) : null;
                        return {
                            project: l,
                            canEdit: (0, f.A)(l, v, { autoTrackExposure: !1 }),
                            isUnavailable: null != e && (0, p.su)(e),
                        };
                    },
                    [e],
                ),
                k = (0, j.A)(e);
            return u.useMemo(
                () => ({
                    project: b,
                    remixProject: n && !k && null != b && (0, A.H_)(b) ? b : null,
                    editProject: h ? b : null,
                    isSettled: null == e || null != b || g,
                }),
                [b, n, k, h, e, g],
            );
        })(e?.conjureProjectId ?? null, l, t),
        { owner: S, isSettled: m } = (0, b.A)(h, t),
        x = S?.getAvatarURL(l, 32);
    return (
        u.useEffect(() => {
            t && "string" == typeof x && (0, n.N)(x);
        }, [t, x]),
        u.useMemo(
            () => ({ creator: S, project: h, remixProject: g, editProject: k, isSettled: null != e && P && m }),
            [S, h, g, k, e, P, m],
        )
    );
}
