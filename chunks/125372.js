var n = l(582128),
    u = l(855986),
    a = l(71393),
    r = l(233470),
    i = l(260498),
    s = l(733791),
    o = l(16619),
    d = l(313537),
    f = l(680032),
    c = l(624048),
    p = l(947275),
    g = l(652215),
    y = l(258576),
    k = l(146587);
function h(t) {
    return t.features.has(g.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
}
function m(t) {
    let e = (0, o.z9)("ConjureProjectServerChange"),
        l = (0, u.bG)([i.Ay], () => (0, d.fL)(i.Ay.getProject(t)), [t]),
        r = (0, u.bG)(
            [a.A],
            () => {
                let t = null == l ? null : a.A.getGuild(l);
                return null == t ? null : h(t);
            },
            [l],
        );
    return n.useMemo(() => e.filter((t) => t.id !== l && (null == r || h(t) === r)), [e, l, r]);
}
l.d(
    e,
    {},
    {
        Ay: function (t) {
            let e = (0, u.bG)([i.Ay], () => i.Ay.getProject(t), [t]),
                l = m(t),
                [a] = n.useState(() => e?.install_scope === "guild"),
                [o] = n.useState(l);
            n.useEffect(() => {
                a && (0, r.GO)(t);
            }, [a, t]);
            let d = (0, s.Bs)(a ? t : null),
                [g, h] = n.useState(null),
                x = null == g ? d : g.target,
                [b, _] = n.useState(null),
                v = o.find((t) => t.id === b) ?? o[0] ?? null,
                [S, A] = n.useState(!1),
                [L, P] = n.useState(null),
                T = e?.name ?? "",
                G = n.useMemo(
                    () => (null == e || null == v ? [] : a ? (0, f.by)(e, x, v.name) : (0, f.dv)(e, v.name)),
                    [e, v, a, x],
                ),
                O = n.useCallback((t) => {
                    (_(t), P(null));
                }, []),
                E = n.useCallback(async () => {
                    if (null == v) return null;
                    (A(!0), P(null), h({ target: d }), (0, c.u6)(t));
                    try {
                        await (0, r.xo)(t, v.id);
                    } catch (l) {
                        (0, c.MX)(t);
                        let e = l?.body?.message;
                        return (
                            P("string" == typeof e ? e : k.intl.string(a ? y.default.mdrXGt : y.default.qDjkvv)),
                            h(null),
                            A(!1),
                            null
                        );
                    }
                    return (
                        A(!1),
                        null != e && (0, p.Ay)(e, a ? "moved" : "added"),
                        k.intl.formatToPlainString(a ? y.default["B+Xtjy"] : y.default.yHhjsi, {
                            app: T,
                            server: v.name,
                        })
                    );
                }, [T, v, d, a, e, t]);
            return {
                appName: T,
                moving: a,
                guilds: o,
                guild: v,
                pickGuild: O,
                rows: G,
                pending: S,
                error: L,
                submit: E,
            };
        },
        Y3: m,
    },
);
