var e = t(582128),
    u = t(855986),
    a = t(233470),
    i = t(260498),
    r = t(951178),
    s = t(877770),
    c = t(685033),
    d = t(817784),
    o = t(146587);
function b(l) {
    let n = "user" === l;
    return [
        {
            value: "collaborators",
            label: o.intl.string(n ? d.default.umob1Q : d.default.GLdC7b),
            description: o.intl.string(n ? d.default.mU6fzr : d.default.Nvva0C),
        },
        { value: "link", label: o.intl.string(d.default["ezD+PA"]), description: o.intl.string(d.default.EcB0kq) },
        { value: "public", label: o.intl.string(d.default.f9AcX6), description: o.intl.string(d.default.vA37l0) },
    ];
}
t.d(
    n,
    {},
    {
        A: function (l) {
            let { loadShareLinks: n = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                t = (0, u.bG)([i.Ay], () => i.Ay.getProject(l) ?? null, [l]),
                { shareLinksEnabled: d, loadFailed: o, setShareLinksEnabled: p, reload: f } = (0, c.A)(l, n),
                [h, g] = e.useState(null),
                [k, v] = e.useState(!1),
                C = e.useCallback(
                    async (l) => {
                        let e = null == t ? null : (0, s.F)(t, d, l);
                        if (null == t || null == e || 0 === Object.keys(e).length) return !0;
                        (g(l), v(!1));
                        let u = !0;
                        try {
                            (await (0, a.CW)(t.id, e), null != e.share_links_enabled && p(e.share_links_enabled));
                        } catch {
                            ((u = !1), v(!0), n && (await f()));
                        }
                        return (g(null), u);
                    },
                    [t, d, p, n, f],
                ),
                A = t?.install_scope,
                _ = e.useMemo(() => b(A), [A]),
                y = null != t && (0, i.PV)(t),
                P = h ?? (null != t ? (0, s.E)(t, d) : null),
                w =
                    null == t
                        ? null
                        : (h ?? ((0, r.XE)(t) ? "public" : "collaborators")) === "public"
                          ? "public"
                          : "collaborators";
            return {
                project: t,
                isOwner: y,
                options: _,
                access: w,
                mode: P,
                canChange: null != t && y,
                changing: null != h,
                loadFailed: o,
                saveFailed: k,
                reload: f,
                changeMode: C,
            };
        },
        R: b,
    },
);
