var e = t(582128),
    u = t(855986),
    r = t(233470),
    a = t(260498),
    i = t(951178),
    s = t(171890),
    c = t(685033),
    o = t(258576),
    b = t(146587);
function d(l) {
    let n = "user" === l,
        t = b.intl.string(n ? o.default.mU6fzr : o.default.Nvva0C);
    return [
        {
            value: "collaborators",
            label: b.intl.string(n ? o.default.umob1Q : o.default.GLdC7b),
            description: t,
            helperText: t,
        },
        {
            value: "link",
            label: b.intl.string(o.default["ezD+PA"]),
            description: b.intl.string(o.default.EcB0kq),
            helperText: b.intl.string(o.default["HOTPt+"]),
        },
        {
            value: "public",
            label: b.intl.string(o.default.f9AcX6),
            description: b.intl.string(o.default.vA37l0),
            helperText: b.intl.string(o.default.llZUpk),
        },
    ];
}
t.d(
    n,
    {},
    {
        A: function (l) {
            let { loadShareLinks: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                t = (0, u.bG)([a.Ay], () => a.Ay.getProject(l) ?? null, [l]),
                { shareLinksEnabled: o, loadFailed: b, setShareLinksEnabled: f, reload: h } = (0, c.A)(l, n),
                [g, p] = e.useState(null),
                [k, _] = e.useState(!1),
                C = e.useCallback(
                    async (l) => {
                        let e = null == t ? null : (0, s.F)(t, o, l);
                        if (null == t || null == e || 0 === Object.keys(e).length) return !0;
                        (p(l), _(!1));
                        let u = !0;
                        try {
                            (await (0, r.CW)(t.id, e), null != e.share_links_enabled && f(e.share_links_enabled));
                        } catch {
                            ((u = !1), _(!0), n && (await h()));
                        }
                        return (p(null), u);
                    },
                    [t, o, f, n, h],
                ),
                v = t?.install_scope,
                y = e.useMemo(() => d(v), [v]),
                A = null != t && (0, a.PV)(t),
                w = g ?? (null != t ? (0, s.E)(t, o) : null),
                E =
                    null == t
                        ? null
                        : (g ?? ((0, i.XE)(t) ? "public" : "collaborators")) === "public"
                          ? "public"
                          : "collaborators";
            return {
                project: t,
                isOwner: A,
                options: y,
                access: E,
                mode: w,
                canChange: null != t && A,
                changing: null != g,
                loadFailed: b,
                saveFailed: k,
                reload: h,
                changeMode: C,
            };
        },
        R: d,
    },
);
