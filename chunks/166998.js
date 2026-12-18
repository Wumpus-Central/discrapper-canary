n.d(t, { u: () => p, default: () => T });
var i = n(477900),
    s = n(582128),
    l = n(855986),
    a = n(116833),
    r = n(617020),
    o = n(331322),
    d = n(691885),
    u = n(683071),
    c = n(56562),
    h = n(626584),
    A = n(967198),
    m = n(594061),
    E = n(617617);
function g() {
    return E.A.getDefaultGuildThemePreference() === c.tI.PERSONAL ? c.tI.PERSONAL : c.tI.GUILD;
}
var C = n(244696),
    I = n(49999),
    N = n(146587),
    _ = n(975366);
let p = "GUILD_THEME_NUX_MODAL",
    S = new h.A("GuildThemeNuxModal");
function T(e) {
    let { guildId: t, markAsDismissed: n, transitionState: h, onClose: E } = e,
        [p, T] = s.useState(g),
        [M, f] = s.useState(null),
        [b, L] = s.useState("init"),
        x = p === c.tI.PERSONAL,
        D = (0, l.bG)([A.A], () => A.A.getGuildId()),
        G = (0, l.bG)(
            [C.A],
            () => {
                let e = C.A.getGuildThemeSnapshot(t);
                return null != e && e.enabled ? (e.themeSettings ?? null) : null;
            },
            [t],
        ),
        R = x ? null : G;
    s.useEffect(() => {
        D !== t && E();
    }, [t, E, D]);
    let O = s.useCallback((e) => {
            (f(null), T(e));
        }, []),
        U = s.useCallback(async () => {
            if ("init" === b) {
                if (D !== t) return void (await E());
                (L("submitting"), f(null));
                try {
                    await (async function (e, t) {
                        let n = t ? c.tI.PERSONAL : c.tI.GUILD;
                        (await (0, m.JM)(n), await (0, m.Sh)(e));
                    })(t, x);
                } catch (e) {
                    (S.error("Failed to save guild theme NUX preference", e), f(N.intl.string(N.t.fEptJP)), L("init"));
                    return;
                }
                (L("submitted"), n(I.i.TAKE_ACTION), await E());
            }
        }, [t, x, n, E, D, b]),
        y = s.useCallback(async () => {
            ("submitted" !== b && n(I.i.USER_DISMISS), await E());
        }, [n, E, b]),
        H = s.useMemo(
            () => [
                { value: c.tI.GUILD, id: "guild", label: N.intl.string(N.t.aN3RNQ) },
                { value: c.tI.PERSONAL, id: "personal", label: N.intl.string(N.t.js8y7t) },
            ],
            [],
        ),
        P = x ? N.intl.string(N.t.cvoikF) : N.intl.string(N.t["cY+Oob"]);
    return (0, i.jsx)(r.k, {
        size: "md",
        transitionState: h,
        onClose: y,
        gradientColor: "blue",
        graphic: {
            type: "dynamic",
            component: a.DynamicGraphicComponent.GUILD_THEME_NUX_PREVIEW,
            aspectRatio: "16/9",
            props: { themeSettings: R },
        },
        title: N.intl.string(N.t.Q9zFy9),
        subtitle: N.intl.string(N.t.XLpBLj),
        actions: [
            {
                text: P,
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
                    value: p,
                    onSelectionChange: O,
                    fullWidth: !0,
                    label: N.intl.string(N.t.Q7mm4g),
                    hideLabel: !0,
                }),
                x && (0, i.jsx)(u.w, { type: "warning", message: N.intl.string(N.t.tTHQAy), role: "status" }),
                null != M && (0, i.jsx)(u.w, { type: "critical", message: M, role: "alert" }),
            ],
        }),
    });
}
