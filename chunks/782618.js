var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(837381),
    o = n(855986),
    d = n(27232),
    u = n(406810),
    c = n(866665),
    _ = n(194261),
    E = n(782134),
    f = n(890856),
    A = n(834730),
    h = n(565645),
    I = n(253932),
    p = n(287809),
    m = n(942875),
    g = n(316747),
    T = n(453997),
    S = n(792348),
    N = n(533491),
    C = n(257645),
    O = n(146587),
    R = n(948611);
function y(e) {
    let {
            sound: t,
            disabled: n,
            inNitroLockedSection: a,
            setIsChildTooltipShowing: l,
            previewSound: o,
            analyticsLocations: f,
            channel: A,
        } = e,
        { emojiId: h, emojiName: I } = t,
        { text: p, icon: m } = (function (e) {
            switch (e) {
                case T.p.FAVORITE:
                    return {
                        text: O.intl.string(O.t["iJA/TE"]),
                        icon: (0, i.jsx)(d.StarIcon, { size: "xs", color: "currentColor", className: R.zr }),
                    };
                case T.p.FREQUENTLY_USED:
                    return {
                        text: O.intl.string(O.t["+cGVV6"]),
                        icon: (0, i.jsx)(u.ClockIcon, { size: "xs", color: "currentColor", className: R.zr }),
                    };
                default:
                    return { text: null, icon: null };
            }
        })(t.type),
        g = r.useCallback(() => {
            l(!0);
        }, [l]),
        S = r.useCallback(() => {
            l(!1);
        }, [l]),
        C = (0, i.jsx)("div", {
            onMouseEnter: g,
            onMouseLeave: S,
            children: (0, i.jsx)(N.PI, { sound: t, previewSound: o, analyticsLocations: f, channel: A }),
        }),
        y = (0, i.jsx)("div", {
            onMouseEnter: null != m ? g : void 0,
            onMouseLeave: null != m ? S : void 0,
            children: (0, i.jsx)(c.m, {
                text: p,
                position: "top",
                children: (0, i.jsx)("div", { className: R.Wo, children: m }),
            }),
        });
    return n && !a
        ? (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)("div", { className: R.LQ }),
                  (0, i.jsx)(_.LockIcon, {
                      size: "refresh_sm",
                      color: "currentColor",
                      className: s()(R.C4, R.hz, R.B3, { [R.hn]: null != h || null != I }),
                  }),
                  (0, i.jsx)("div", {
                      className: R.d7,
                      children: (0, i.jsxs)("div", { className: R.O5, children: [C, y] }),
                  }),
              ],
          })
        : (0, i.jsxs)("div", {
              className: R.d7,
              children: [
                  (0, i.jsx)("div", { className: R.LQ }),
                  (0, i.jsxs)("div", {
                      className: R.O5,
                      children: [
                          C,
                          n
                              ? (0, i.jsx)(_.LockIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    className: s()(R.C4, R.hz),
                                })
                              : (0, i.jsx)(E.PlayIcon, { size: "xs", color: "currentColor", className: R.C4 }),
                          y,
                      ],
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
                    interactive: u,
                    onMouseEnter: _,
                    openUpsellForSound: E,
                    analyticsLocations: T,
                    inNitroLockedSection: N = !1,
                    ref: L,
                } = e,
                { emojiId: b, emojiName: D } = t,
                v = (0, m._9)(t),
                P = (0, o.bG)([p.default], () => p.default.getCurrentUser()),
                {
                    playSoundboardSound: M,
                    previewSound: U,
                    isPlayingSound: w,
                } = (0, S.A)(
                    t,
                    n?.id ?? null,
                    I.dG.getSetting()?.volume ?? 100,
                    n?.isVocal() ? C.a.VOICE : C.a.DEFAULT,
                ),
                G = r.useRef(null),
                x = `sound-${t.soundId}`,
                k = (0, l.rm)(x),
                F = r.useMemo(() => ({ ...k, id: x, role: "button" }), [k, x]),
                B = null != b || null != D,
                V = !(0, g.Ir)(P, t, n, !1),
                [H, j] = r.useState(!1),
                W = r.useCallback(
                    (e) => {
                        V ? E?.(e) : M(T);
                    },
                    [V, E, M, T],
                );
            return (0, i.jsx)("li", {
                ref: L,
                className: s()(R.H, a),
                onMouseEnter: _,
                children: (0, i.jsx)(c.m, {
                    text: v,
                    position: "top",
                    shouldShow: !H,
                    delay: 500,
                    children: (0, i.jsxs)(f.s, {
                        buttonProps: F,
                        "aria-label": O.intl.formatToPlainString(O.t.tuMUJ2, { emojiName: D, soundName: v }),
                        className: s()(R.aG, R.CS, { [R.he]: w, [R.wT]: u, [R.fx]: !u }, d),
                        onClick: W,
                        children: [
                            (0, i.jsxs)("div", {
                                className: s()(R.KM, { [R.hn]: B }),
                                "aria-hidden": !0,
                                ref: G,
                                children: [
                                    B && (0, i.jsx)(h.A, { emojiId: b, emojiName: D, className: R.Zg }),
                                    (0, i.jsx)(A.E, {
                                        variant: "body-xs/medium",
                                        color: u ? "text-default" : "text-muted",
                                        className: s()(R.TW, { [R.hn]: B }),
                                        children: v,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(y, {
                                sound: t,
                                disabled: V,
                                inNitroLockedSection: N,
                                setIsChildTooltipShowing: j,
                                previewSound: U,
                                analyticsLocations: T,
                                channel: n,
                            }),
                        ],
                    }),
                }),
            });
        },
    },
);
