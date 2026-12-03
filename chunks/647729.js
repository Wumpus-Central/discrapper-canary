var n = l(477900),
    r = l(582128),
    a = l(503698),
    i = l.n(a),
    s = l(855986),
    u = l(765178),
    o = l(943654),
    d = l(775602),
    c = l(287809),
    _ = l(998304),
    m = l(253400),
    f = l(988341),
    g = l(861304),
    b = l(873571),
    p = l(97192),
    x = l(193579);
let v = m.Ay.getEnableHardwareAcceleration();
function y(e) {
    return (0, b.ux)(e) + 1e3;
}
l.d(
    t,
    {},
    {
        $: function (e) {
            let { isLevelUp: t, startDelay: l = 200, isMotionSkipped: n = !1 } = e,
                r = n ? 0 : l + y(t);
            return { "--custom-badge-unlock-reveal": `${r}ms` };
        },
        A: function (e) {
            let {
                    badge: t,
                    previousTierKey: l,
                    canStart: a,
                    surface: m,
                    size: S = "large",
                    startDelay: N = 200,
                    onStart: T,
                    onEnd: A,
                } = e,
                h = (0, s.bG)([d.Ay], () => d.Ay.useReducedMotion),
                { previousTier: E, currentTier: R } = (0, b.VR)(t, l),
                C = null != E,
                U = N + y(C),
                [k, j] = r.useState(!1),
                [w, O] = r.useState(!1),
                [$, M] = r.useState(!1),
                [P, I] = r.useState(!1),
                F = v && !h,
                H = w && F && !P,
                L = (0, p.C)((0, b.AO)(t, R, !1)) ?? p.P,
                q = r.useMemo(() => ({ fill: (0, _.E2)(L) }), [L]),
                B = r.useCallback(
                    (e) => {
                        (j(!0), I(e), T?.(e));
                    },
                    [T],
                );
            return (
                r.useEffect(() => {
                    k &&
                        (u.O.announce((0, f.kD)(t, l), "polite"),
                        (0, g.default)({
                            actionName: "badge_unlock_viewed",
                            badge: t,
                            displayedUserId: c.default.getCurrentUser()?.id,
                            isSociallyNavigated: !1,
                            surface: m,
                        }));
                }, [k]),
                r.useEffect(() => {
                    if (!k) return;
                    let e = setTimeout(() => O(!0), P ? 0 : U);
                    return () => clearTimeout(e);
                }, [P, k, U]),
                r.useEffect(() => {
                    if (!k) return;
                    let e = N + (0, b.ux)(C) + 1500,
                        t = setTimeout(() => M(!0), P || h ? 0 : e);
                    return () => clearTimeout(t);
                }, [C, P, h, k, N]),
                r.useEffect(() => {
                    $ && A?.();
                }, [$]),
                (0, n.jsxs)("div", {
                    className: x.Tl,
                    "aria-hidden": !0,
                    children: [
                        F &&
                            (0, n.jsx)(o.x, {
                                artboard: "Web",
                                autoplay: H,
                                dataBinding: q,
                                className: i()(x.U6, "small" === S && x.Pv, !H && x.qJ),
                            }),
                        (0, n.jsx)(b.Ay, {
                            badge: t,
                            previousTierKey: l,
                            size: S,
                            startDelay: N,
                            canStart: a,
                            onStart: B,
                        }),
                    ],
                })
            );
        },
    },
);
