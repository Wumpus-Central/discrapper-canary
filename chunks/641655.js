var n = e(582128),
    u = e(855986),
    a = e(233470),
    i = e(260498),
    r = e(951178),
    s = e(877770),
    c = e(685033),
    d = e(258576),
    o = e(146587);
function b(l) {
    let t = "user" === l,
        e = o.intl.string(t ? d.default.mU6fzr : d.default.Nvva0C);
    return [
        {
            value: "collaborators",
            label: o.intl.string(t ? d.default.umob1Q : d.default.GLdC7b),
            description: e,
            helperText: e,
        },
        {
            value: "link",
            label: o.intl.string(d.default["ezD+PA"]),
            description: o.intl.string(d.default.EcB0kq),
            helperText: o.intl.string(d.default["HOTPt+"]),
        },
        {
            value: "public",
            label: o.intl.string(d.default.f9AcX6),
            description: o.intl.string(d.default.vA37l0),
            helperText: o.intl.string(d.default.llZUpk),
        },
    ];
}
e.d(
    t,
    {},
    {
        A: function (l) {
            let { loadShareLinks: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                e = (0, u.bG)([i.Ay], () => i.Ay.getProject(l) ?? null, [l]),
                { shareLinksEnabled: d, loadFailed: o, setShareLinksEnabled: p, reload: h } = (0, c.A)(l, t),
                [f, g] = n.useState(null),
                [k, v] = n.useState(!1),
                C = n.useCallback(
                    async (l) => {
                        let n = null == e ? null : (0, s.F)(e, d, l);
                        if (null == e || null == n || 0 === Object.keys(n).length) return !0;
                        (g(l), v(!1));
                        let u = !0;
                        try {
                            (await (0, a.CW)(e.id, n), null != n.share_links_enabled && p(n.share_links_enabled));
                        } catch {
                            ((u = !1), v(!0), t && (await h()));
                        }
                        return (g(null), u);
                    },
                    [e, d, p, t, h],
                ),
                A = e?.install_scope,
                _ = n.useMemo(() => b(A), [A]),
                P = null != e && (0, i.PV)(e),
                y = f ?? (null != e ? (0, s.E)(e, d) : null),
                w =
                    null == e
                        ? null
                        : (f ?? ((0, r.XE)(e) ? "public" : "collaborators")) === "public"
                          ? "public"
                          : "collaborators";
            return {
                project: e,
                isOwner: P,
                options: _,
                access: w,
                mode: y,
                canChange: null != e && P,
                changing: null != f,
                loadFailed: o,
                saveFailed: k,
                reload: h,
                changeMode: C,
            };
        },
        R: b,
    },
);
