t.d(l, { A: () => g });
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
function g(e, l, t) {
    let {
            project: g,
            remixProject: h,
            editProject: k,
            isSettled: P,
        } = (function (e, l, t) {
            let n = (0, d.m0)({ guildId: l ?? void 0, location: v }) && null != l;
            u.useEffect(() => {
                t && null != e && (0, p.tF)([e]);
            }, [t, e]);
            let {
                    project: b,
                    canEdit: g,
                    isUnavailable: h,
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
                    editProject: g ? b : null,
                    isSettled: null == e || null != b || h,
                }),
                [b, n, k, g, e, h],
            );
        })(e?.conjureProjectId ?? null, l, t),
        { owner: S, originalOwner: m = null, isSettled: w } = (0, b.A)(g, t),
        x = S?.getAvatarURL(l, 32);
    return (
        u.useEffect(() => {
            t && "string" == typeof x && (0, n.N)(x);
        }, [t, x]),
        u.useMemo(
            () => ({
                creator: S,
                originalCreator: m,
                project: g,
                remixProject: h,
                editProject: k,
                isSettled: null != e && P && w,
            }),
            [S, m, g, h, k, e, P, w],
        )
    );
}
