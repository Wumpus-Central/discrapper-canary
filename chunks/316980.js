n.d(l, { A: () => j });
var t = n(582128),
    r = n(11044),
    s = n(855986),
    a = n(945810),
    u = n(696451),
    i = n(71393),
    o = n(576705),
    d = n(287809),
    c = n(499466),
    f = n(233470),
    p = n(260498),
    m = n(490342),
    x = n(200391);
let A = "ConjureAppHoverCard";
var g = n(631030);
function j(e, l, n) {
    let {
            project: j,
            remixProject: h,
            editProject: v,
            isSettled: _,
        } = (function (e, l, n) {
            let r = (0, c.m0)({ guildId: l ?? void 0, location: A }) && null != l;
            t.useEffect(() => {
                n && null != e && (0, f.tF)([e]);
            }, [n, e]);
            let {
                    project: g,
                    canEdit: j,
                    isUnavailable: h,
                } = (0, s.cf)(
                    [p.Ay, i.A, u.Ay, o.A, d.default, a.Bt],
                    () => {
                        let l = null != e ? (p.Ay.getProject(e) ?? null) : null;
                        return {
                            project: l,
                            canEdit: (0, m.A)(l, A, { autoTrackExposure: !1 }),
                            isUnavailable: null != e && (0, f.su)(e),
                        };
                    },
                    [e],
                ),
                v = (0, x.A)(e);
            return t.useMemo(
                () => ({
                    project: g,
                    remixProject: r && !v && null != g && (0, p.H_)(g) ? g : null,
                    editProject: j ? g : null,
                    isSettled: null == e || null != g || h,
                }),
                [g, r, v, j, e, h],
            );
        })(e?.conjureProjectId ?? null, l, n),
        { owner: C, originalOwner: E = null, isSettled: I } = (0, g.A)(j, n),
        b = C?.getAvatarURL(l, 32);
    return (
        t.useEffect(() => {
            n && "string" == typeof b && (0, r.N)(b);
        }, [n, b]),
        t.useMemo(
            () => ({
                creator: C,
                originalCreator: E,
                project: j,
                remixProject: h,
                editProject: v,
                isSettled: null != e && _ && I,
            }),
            [C, E, j, h, v, e, _, I],
        )
    );
}
