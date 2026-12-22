n.d(t, { u: () => _, default: () => T });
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
    m = n(967198),
    A = n(594061),
    g = n(617617);
function E() {
    return g.A.getDefaultGuildThemePreference() === c.tI.PERSONAL ? c.tI.PERSONAL : c.tI.GUILD;
}
var I = n(244696),
    C = n(49999),
    N = n(146587),
    p = n(975366);
let _ = "GUILD_THEME_NUX_MODAL",
    S = new h.A("GuildThemeNuxModal");
function T(e) {
    let { guildId: t, markAsDismissed: n, transitionState: h, onClose: g } = e,
        [_, T] = s.useState(E),
        [f, M] = s.useState(null),
        [b, L] = s.useState("init"),
        x = _ === c.tI.PERSONAL,
        D = (0, l.bG)([m.A], () => m.A.getGuildId()),
        O = (0, l.bG)(
            [I.A],
            () => {
                let e = I.A.getGuildThemeSnapshot(t);
                return null != e && e.enabled ? (e.themeSettings ?? null) : null;
            },
            [t],
        ),
        U = x ? null : O;
    s.useEffect(() => {
        D !== t && g();
    }, [t, g, D]);
    let G = s.useCallback((e) => {
            (M(null), T(e));
        }, []),
        R = s.useCallback(async () => {
            if ("init" === b) {
                if (D !== t) return void (await g());
                (L("submitting"), M(null));
                try {
                    await (async function (e, t) {
                        let n = t ? c.tI.PERSONAL : c.tI.GUILD;
                        (await (0, A.JM)(n), await (0, A.Sh)(e));
                    })(t, x);
                } catch (e) {
                    (S.error("Failed to save guild theme NUX preference", e), M(N.intl.string(N.t.fEptJP)), L("init"));
                    return;
                }
                (L("submitted"), n(C.i.TAKE_ACTION), await g());
            }
        }, [t, x, n, g, D, b]),
        y = s.useCallback(async () => {
            ("submitted" !== b && n(C.i.USER_DISMISS), await g());
        }, [n, g, b]),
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
        transitionState: h,
        onClose: y,
        gradientColor: "blue",
        graphic: {
            type: "dynamic",
            component: a.DynamicGraphicComponent.GUILD_THEME_NUX_PREVIEW,
            aspectRatio: "16/9",
            props: { themeSettings: U },
        },
        title: N.intl.string(N.t.Q9zFy9),
        subtitle: N.intl.string(N.t.XLpBLj),
        actions: [
            {
                text: v,
                variant: x ? "secondary" : "primary",
                loading: "submitting" === b,
                disabled: "submitting" === b,
                onClick: R,
            },
        ],
        children: (0, i.jsxs)(o.B, {
            direction: "vertical",
            gap: 16,
            className: p.r,
            children: [
                (0, i.jsx)(d.l, {
                    selectionMode: "single",
                    options: H,
                    value: _,
                    onSelectionChange: G,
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
