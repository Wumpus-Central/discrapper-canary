n.d(t, { u: () => S, default: () => T });
var i = n(477900),
    s = n(582128),
    l = n(855986),
    a = n(116833),
    r = n(617020),
    o = n(331322),
    d = n(691885),
    u = n(683071),
    c = n(56562),
    A = n(626584),
    h = n(967198),
    m = n(594061),
    E = n(617617);
function g() {
    return E.A.getDefaultGuildThemePreference() === c.tI.PERSONAL ? c.tI.PERSONAL : c.tI.GUILD;
}
var I = n(244696),
    C = n(49999),
    N = n(146587),
    _ = n(975366);
let S = "GUILD_THEME_NUX_MODAL",
    p = new A.A("GuildThemeNuxModal");
function T(e) {
    let { guildId: t, markAsDismissed: n, transitionState: A, onClose: E } = e,
        [S, T] = s.useState(g),
        [f, M] = s.useState(null),
        [b, L] = s.useState("init"),
        x = S === c.tI.PERSONAL,
        D = (0, l.bG)([h.A], () => h.A.getGuildId()),
        R = (0, l.bG)(
            [I.A],
            () => {
                let e = I.A.getGuildThemeSnapshot(t);
                return null != e && e.enabled ? (e.themeSettings ?? null) : null;
            },
            [t],
        ),
        G = x ? null : R;
    s.useEffect(() => {
        D !== t && E();
    }, [t, E, D]);
    let O = s.useCallback((e) => {
            (M(null), T(e));
        }, []),
        U = s.useCallback(async () => {
            if ("init" === b) {
                if (D !== t) return void (await E());
                (L("submitting"), M(null));
                try {
                    await (async function (e, t) {
                        let n = t ? c.tI.PERSONAL : c.tI.GUILD;
                        (await (0, m.JM)(n), await (0, m.Sh)(e));
                    })(t, x);
                } catch (e) {
                    (p.error("Failed to save guild theme NUX preference", e), M(N.intl.string(N.t.fEptJP)), L("init"));
                    return;
                }
                (L("submitted"), n(C.i.TAKE_ACTION), await E());
            }
        }, [t, x, n, E, D, b]),
        y = s.useCallback(async () => {
            ("submitted" !== b && n(C.i.USER_DISMISS), await E());
        }, [n, E, b]),
        H = s.useMemo(
            () => [
                { value: c.tI.GUILD, id: "guild", label: N.intl.string(N.t.aN3RNQ) },
                { value: c.tI.PERSONAL, id: "personal", label: N.intl.string(N.t.js8y7t) },
            ],
            [],
        ),
        v = x ? N.intl.string(N.t.cvoikF) : N.intl.string(N.t["cY+Oob"]);
    return (0, i.jsx)(r.k, {
        size: "md",
        transitionState: A,
        onClose: y,
        gradientColor: "blue",
        graphic: {
            type: "dynamic",
            component: a.DynamicGraphicComponent.GUILD_THEME_NUX_PREVIEW,
            aspectRatio: "16/9",
            props: { themeSettings: G },
        },
        title: N.intl.string(N.t.Q9zFy9),
        subtitle: N.intl.string(N.t.XLpBLj),
        actions: [
            {
                text: v,
                variant: x ? "secondary" : "primary",
                loading: "submitting" === b,
                disabled: "submitting" === b,
                onClick: U,
            },
        ],
        children: (0, i.jsxs)(o.B, {
            direction: "vertical",
            gap: 16,
            className: _.r,
            children: [
                (0, i.jsx)(d.l, {
                    selectionMode: "single",
                    options: H,
                    value: S,
                    onSelectionChange: O,
                    fullWidth: !0,
                    label: N.intl.string(N.t.Q7mm4g),
                    hideLabel: !0,
                }),
                x && (0, i.jsx)(u.w, { type: "warning", message: N.intl.string(N.t.tTHQAy), role: "status" }),
                null != f && (0, i.jsx)(u.w, { type: "critical", message: f, role: "alert" }),
            ],
        }),
    });
}
