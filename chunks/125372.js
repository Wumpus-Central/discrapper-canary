var n = l(582128),
    u = l(855986),
    r = l(71393),
    a = l(233470),
    i = l(260498),
    s = l(733791),
    o = l(16619),
    d = l(313537),
    f = l(680032),
    c = l(624048),
    p = l(947275),
    y = l(652215),
    g = l(215380),
    k = l(146587);
function h(t) {
    return t.features.has(y.GuildFeatures.INTERNAL_EMPLOYEE_ONLY);
}
function m(t) {
    let e = (0, o.z9)("ConjureProjectServerChange"),
        l = (0, u.bG)([i.Ay], () => (0, d.fL)(i.Ay.getProject(t)), [t]),
        a = (0, u.bG)(
            [r.A],
            () => {
                let t = null == l ? null : r.A.getGuild(l);
                return null == t ? null : h(t);
            },
            [l],
        );
    return n.useMemo(() => e.filter((t) => t.id !== l && (null == a || h(t) === a)), [e, l, a]);
}
l.d(
    e,
    {},
    {
        Ay: function (t) {
            let e = (0, u.bG)([i.Ay], () => i.Ay.getProject(t), [t]),
                l = m(t),
                [r] = n.useState(() => e?.install_scope === "guild"),
                [o] = n.useState(l);
            n.useEffect(() => {
                r && (0, a.GO)(t);
            }, [r, t]);
            let d = (0, s.Bs)(r ? t : null),
                [y, h] = n.useState(null),
                x = null == y ? d : y.target,
                [_, b] = n.useState(null),
                v = o.find((t) => t.id === _) ?? o[0] ?? null,
                [S, L] = n.useState(!1),
                [P, A] = n.useState(null),
                G = e?.name ?? "",
                O = n.useMemo(
                    () => (null == e || null == v ? [] : r ? (0, f.by)(e, x, v.name) : (0, f.dv)(e, v.name)),
                    [e, v, r, x],
                ),
                T = n.useCallback((t) => {
                    (b(t), A(null));
                }, []),
                E = n.useCallback(async () => {
                    if (null == v) return null;
                    (L(!0), A(null), h({ target: d }), (0, c.u6)(t));
                    try {
                        await (0, a.xo)(t, v.id);
                    } catch (l) {
                        (0, c.MX)(t);
                        let e = l?.body?.message;
                        return (
                            A("string" == typeof e ? e : k.intl.string(r ? g.default.mdrXGt : g.default.qDjkvv)),
                            h(null),
                            L(!1),
                            null
                        );
                    }
                    return (
                        L(!1),
                        null != e && (0, p.Ay)(e, r ? "moved" : "added"),
                        k.intl.formatToPlainString(r ? g.default["B+Xtjy"] : g.default.yHhjsi, {
                            app: G,
                            server: v.name,
                        })
                    );
                }, [G, v, d, r, e, t]);
            return {
                appName: G,
                moving: r,
                guilds: o,
                guild: v,
                pickGuild: T,
                rows: O,
                pending: S,
                error: P,
                submit: E,
            };
        },
        Kt: h,
        Y3: m,
    },
);
