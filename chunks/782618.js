var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(837381),
    o = n(855986),
    d = n(27232),
    c = n(406810),
    u = n(866665),
    _ = n(194261),
    E = n(782134),
    A = n(890856),
    f = n(834730),
    h = n(565645),
    I = n(253932),
    p = n(287809),
    m = n(942875),
    g = n(458976),
    T = n(453997),
    S = n(792348),
    N = n(533491),
    C = n(257645),
    O = n(792996),
    R = n(948611);
function y(e) {
    let { sound: t, disabled: n, setIsChildTooltipShowing: a, previewSound: l, analyticsLocations: o } = e,
        { emojiId: A, emojiName: f } = t,
        { text: h, icon: I } = (function (e) {
            switch (e) {
                case T.p.FAVORITE:
                    return {
                        text: O.intl.string(O.t["iJA/TE"]),
                        icon: (0, i.jsx)(d.StarIcon, { size: "xs", color: "currentColor", className: R.zr }),
                    };
                case T.p.FREQUENTLY_USED:
                    return {
                        text: O.intl.string(O.t["+cGVV6"]),
                        icon: (0, i.jsx)(c.ClockIcon, { size: "xs", color: "currentColor", className: R.zr }),
                    };
                default:
                    return { text: null, icon: null };
            }
        })(t.type),
        p = r.useCallback(() => {
            a(!0);
        }, [a]),
        m = r.useCallback(() => {
            a(!1);
        }, [a]),
        g = (0, i.jsx)("div", {
            onMouseEnter: p,
            onMouseLeave: m,
            children: (0, i.jsx)(N.PI, { sound: t, previewSound: l, analyticsLocations: o }),
        }),
        S = (0, i.jsx)("div", {
            onMouseEnter: null != I ? p : void 0,
            onMouseLeave: null != I ? m : void 0,
            children: (0, i.jsx)(u.m, {
                text: h,
                position: "top",
                children: (0, i.jsx)("div", { className: R.Wo, children: I }),
            }),
        });
    return n
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)("div", { className: R.LQ }),
                  (0, i.jsx)(_.LockIcon, {
                      size: "refresh_sm",
                      color: "currentColor",
                      className: s()(R.C4, R.hz, R.B3, { [R.hn]: null != A || null != f }),
                  }),
                  (0, i.jsx)("div", {
                      className: R.d7,
                      children: (0, i.jsxs)("div", { className: R.O5, children: [g, S] }),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: R.d7,
              children: [
                  (0, i.jsx)("div", { className: R.LQ }),
                  (0, i.jsxs)("div", {
                      className: R.O5,
                      children: [g, (0, i.jsx)(E.PlayIcon, { size: "xs", color: "currentColor", className: R.C4 }), S],
                  }),
              ],
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    sound: t,
                    channel: n,
                    containerClassName: a,
                    className: d,
                    interactive: c,
                    onMouseEnter: _,
                    openUpsellForSound: E,
                    analyticsLocations: T,
                    ref: N,
                } = e,
                { emojiId: L, emojiName: b } = t,
                D = (0, m._9)(t),
                v = (0, o.bG)([p.default], () => p.default.getCurrentUser()),
                {
                    playSoundboardSound: P,
                    previewSound: M,
                    isPlayingSound: U,
                } = (0, S.A)(
                    t,
                    n?.id ?? null,
                    I.dG.getSetting()?.volume ?? 100,
                    n?.isVocal() ? C.a.VOICE : C.a.DEFAULT,
                ),
                w = r.useRef(null),
                G = `sound-${t.soundId}`,
                x = (0, l.rm)(G),
                k = r.useMemo(() => ({ ...x, id: G, role: "button" }), [x, G]),
                F = null != L || null != b,
                B = !(0, g.Ir)(v, t, n, !1),
                [V, H] = r.useState(!1),
                j = r.useCallback(
                    (e) => {
                        B ? E?.(e) : P(T);
                    },
                    [B, E, P, T],
                );
            return (0, i.jsx)("li", {
                ref: N,
                className: s()(R.H, a),
                onMouseEnter: _,
                children: (0, i.jsx)(u.m, {
                    text: D,
                    position: "top",
                    shouldShow: !V,
                    delay: 500,
                    children: (0, i.jsxs)(A.s, {
                        buttonProps: k,
                        "aria-label": O.intl.formatToPlainString(O.t.tuMUJ2, { emojiName: b, soundName: D }),
                        className: s()(R.aG, R.CS, { [R.he]: U, [R.wT]: c, [R.fx]: !c }, d),
                        onClick: j,
                        children: [
                            (0, i.jsxs)("div", {
                                className: s()(R.KM, { [R.hn]: F }),
                                "aria-hidden": !0,
                                ref: w,
                                children: [
                                    F && (0, i.jsx)(h.A, { emojiId: L, emojiName: b, className: R.Zg }),
                                    (0, i.jsx)(f.E, {
                                        variant: "body-xs/medium",
                                        color: c ? "text-default" : "text-muted",
                                        className: s()(R.TW, { [R.hn]: F }),
                                        children: D,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(y, {
                                sound: t,
                                disabled: B,
                                setIsChildTooltipShowing: H,
                                previewSound: M,
                                analyticsLocations: T,
                            }),
                        ],
                    }),
                }),
            });
        },
    },
);
