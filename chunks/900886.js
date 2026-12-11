l.d(t, { default: () => E });
var n = l(477900),
    a = l(582128),
    i = l(404938),
    u = l(950305),
    s = l(858899),
    r = l(890497),
    o = l(95264),
    d = l(782545),
    c = l(855986),
    f = l(233470),
    g = l(260498),
    m = l(624048),
    p = l(418811),
    v = l(947275),
    S = l(125372),
    h = l(258576),
    k = l(146587);
let C = "personal",
    b = new Map(),
    y = new Map(),
    w = new Map(),
    x = new Set();
function M(e, t) {
    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    for (let n of (null == t ? b.delete(e) : b.set(e, t), l && y.set(e, (y.get(e) ?? 0) + 1), [...x])) n();
}
function A(e) {
    return (x.add(e), () => x.delete(e));
}
function E(e) {
    let { projectId: t, currentGuildId: l, transitionState: x, onClose: E } = e,
        T = (function (e) {
            let t = (0, c.bG)([g.Ay], () => g.Ay.getProject(e), [e]) ?? null,
                l = (0, S.Y3)(e),
                n = a.useSyncExternalStore(A, () => b.get(e) ?? null),
                [i, u] = a.useState(null),
                s = a.useSyncExternalStore(A, () => y.get(e) ?? 0),
                [r] = a.useState(s),
                o = a.useMemo(() => ({ fromServer: t?.install_scope === "guild", guilds: l }), [t?.install_scope, l]),
                { fromServer: d, guilds: x } = n ?? i ?? o,
                [E, T] = a.useState(null),
                j = a.useSyncExternalStore(A, () => w.get(e) ?? null),
                [G, _] = a.useState(j),
                I = j !== G ? (j?.message ?? null) : null,
                Y = (E === C ? d : x.some((e) => e.id === E)) ? E : null,
                L = a.useCallback(
                    (t) => {
                        (T(t), _(w.get(e) ?? null));
                    },
                    [e],
                ),
                P = a.useCallback(async () => {
                    let l = Y === C,
                        n = x.find((e) => e.id === Y);
                    if (null == t || (null == n && !l) || b.has(e)) return null;
                    let a = { fromServer: d, guilds: x };
                    (M(e, a), u(a), _(w.get(e) ?? null), (0, m.u6)(e));
                    try {
                        null == n ? await (0, f.kY)(e) : await (0, f.xo)(e, n.id);
                    } catch (l) {
                        var i;
                        let t;
                        return (
                            (0, m.MX)(e),
                            u(null),
                            (t = null != n && l?.status === 403),
                            (i = k.intl.string(t ? h.default["5SqC1n"] : h.default.A8U0kI)),
                            w.set(e, { message: i }),
                            M(e, null),
                            null
                        );
                    }
                    M(e, null, !0);
                    let s = () => (n?.id, void (0, p.A)(t));
                    if (null == n) {
                        (0, v.Lj)(t, "removed");
                        let l = g.Ay.getIntegrationStatus(e)?.owner_authorization_revoked === !0;
                        return { message: k.intl.string(l ? h.default.BNILnT : h.default.fMcCGp), open: s };
                    }
                    return (
                        (0, v.Lj)(t, d ? "moved" : "added"),
                        { message: k.intl.formatToPlainString(h.default["J/WRVu"], { server: n.name }), open: s }
                    );
                }, [Y, d, x, t, e]);
            return {
                project: t,
                fromServer: d,
                guilds: x,
                destination: Y,
                pickDestination: L,
                hint: d && null == Y ? null : k.intl.string(d && Y !== C ? h.default["+4A5Lz"] : h.default["IO+at5"]),
                pending: null != n,
                error: I,
                movedElsewhere: null == i && s !== r,
                submit: P,
            };
        })(t),
        { project: j, fromServer: G, guilds: _, destination: I, hint: Y, pending: L, error: P, movedElsewhere: U } = T;
    a.useEffect(() => {
        U && E();
    }, [U, E]);
    let z = a.useMemo(
            () => (0, d.A)(G ? { value: C, label: k.intl.string(h.default["4GZfkV"]), leading: u.UserIcon } : null, _),
            [G, _],
        ),
        J = G || _.length > 0;
    return (0, n.jsx)(i.a, {
        transitionState: x,
        onClose: E,
        dismissable: !L,
        size: "md",
        title:
            null != j
                ? k.intl.formatToPlainString(h.default.JkFQk4, { projectName: j.name })
                : k.intl.string(h.default.J9OF2X),
        subtitle: k.intl.format(G ? h.default.CYYB01 : h.default.Tm08Vx, {
            onMakeCopy: function () {
                null == j || L || (E(), (0, o.A)(j, l));
            },
        }),
        notice: null != P ? { type: "critical", message: P, role: "alert" } : void 0,
        actions: [
            { text: k.intl.string(k.t["ETE/oC"]), variant: "secondary", onClick: E, disabled: L },
            {
                text: k.intl.string(h.default.EGt8GG),
                variant: "primary",
                onClick: async function () {
                    let e = await T.submit();
                    null != e && (e.open(), (0, s.P0)({ text: e.message, variant: "success" }), E());
                },
                loading: L,
                disabled: null == I || L,
            },
        ],
        children: (0, n.jsx)(r.Z, {
            selectionMode: "single",
            label: k.intl.string(h.default.wcTYHC),
            placeholder: k.intl.string(h.default["UMvU+1"]),
            options: z,
            value: I ?? void 0,
            onSelectionChange: T.pickDestination,
            helperText: J ? (Y ?? void 0) : k.intl.string(h.default.NXvmoQ),
            disabled: L || !J,
            fullWidth: !0,
        }),
    });
}
