n.d(t, { PI: () => Y, dT: () => $, Ay: () => ee });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(837381),
    o = n(855986),
    u = n(451988),
    c = n(646514),
    d = n(866665),
    m = n(939249),
    h = n(342073),
    x = n(27232),
    p = n(505930),
    j = n(782134),
    f = n(194261),
    g = n(307301),
    v = n(834730),
    N = n(890856),
    I = n(565645),
    b = n(775602),
    E = n(688810),
    A = n(21161),
    C = n(850992),
    T = n(456086),
    y = n(435558),
    _ = n(115560),
    S = n(716365),
    O = n(407781),
    R = n(287809),
    G = n(194486),
    M = n(178226);
function D(e) {
    let { sound: t, containerDimensions: n, ref: a } = e,
        i = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        r = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        [u, c] = s.useState([]),
        d = u.length < 50,
        m = t?.emojiId != null || t?.emojiName != null,
        h = s.useCallback(() => {
            if (!r && d && m && null != i) {
                let e = (0, S.Br)({ id: t.emojiId, name: t.emojiName ?? "", animated: !1 }),
                    n = null != t.emojiId,
                    l = G.B.PREMIUM,
                    s = (0, y.random)(S.Bf[l].length, !1),
                    a = { id: (0, _.A)(), animationId: s, animationType: l, shouldResize: n, url: e, userId: i.id };
                c((e) => [...e, a]);
            }
        }, [r, d, m, i, t]);
    s.useImperativeHandle(a, () => ({ addAnimation: h }));
    let x = s.useCallback((e) => {
        c((t) => {
            let n = [...t],
                l = n.findIndex((t) => t.id === e);
            return (n.splice(l, 1), n);
        });
    }, []);
    return r || !m
        ? null
        : (0, l.jsx)("div", {
              className: M.z,
              style: { width: n.width, height: n.height },
              children: u.map((e) => (0, l.jsx)(O.A, { containerDimensions: n, effect: e, onComplete: x }, e.id)),
          });
}
var k = n(253932),
    P = n(967198),
    w = n(129230),
    L = n(796774),
    U = n(209932),
    B = n(807348),
    V = n(458976),
    z = n(792348),
    W = n(496502),
    F = n(652215),
    H = n(77183),
    J = n(257645),
    K = n(792996),
    q = n(948611);
function $(e) {
    let { disabled: t = !1, onClick: n, text: s, children: a, tooltipPosition: r = "top", ref: o } = e;
    return (0, l.jsx)(d.m, {
        text: s,
        position: r,
        children: (0, l.jsx)(m.D, {
            innerRef: o,
            "aria-label": s,
            className: i()(q.zr, { [q.$9]: t }),
            onClick: n,
            children: a,
        }),
    });
}
function Y(e) {
    let { sound: t, previewSound: n, disabled: s = !1, tooltipPosition: a = "top", analyticsLocations: i } = e,
        r = (0, o.bG)([P.A], () => P.A.getGuildId()),
        u = (0, l.jsx)(h.WaveformIcon, { size: "md", color: "currentColor", className: q.Wo });
    return (0, l.jsx)($, {
        tooltipPosition: a,
        disabled: s,
        onClick: function (e) {
            (w.default.track(F.HAw.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, {
                sound_id: t.soundId,
                sound_name: t.name,
                sound_guild_id: t.guildId,
                location_guild_id: r,
                location_stack: i,
            }),
                e.stopPropagation(),
                e.currentTarget.blur(),
                n());
        },
        text: K.intl.formatToPlainString(K.t["/8fYO5"], { emojiName: t.emojiName, soundName: t.name }),
        children: u,
    });
}
function X(e) {
    let { sound: t, disabled: n = !1 } = e,
        { analyticsLocations: a } = (0, E.Ay)(),
        r = (0, o.bG)([U.A], () => U.A.isFavoriteSound(t.soundId), [t.soundId]),
        u = s.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.currentTarget.blur(),
                    r
                        ? (0, L.eS)(t.soundId)
                        : ((0, V.Ni)({ sound: t, location: { ...a, object: F.ZSU.SOUNDBOARD_SOUND } }),
                          (0, L.Rp)(t.soundId)));
            },
            [r, t, a],
        );
    return (0, l.jsx)($, {
        disabled: n,
        onClick: u,
        text: K.intl.formatToPlainString(r ? K.t.lQLsjc : K.t.Y5DOs4, { emojiName: t.emojiName, soundName: t.name }),
        children: r
            ? (0, l.jsx)(x.StarIcon, {
                  size: "xs",
                  className: i()(q.Wo, q.gj),
                  color: c.A.unsafe_rawColors.PLATFORM_GOLD.css,
              })
            : (0, l.jsx)(p.StarOutlineIcon, { size: "xs", color: "currentColor", className: q.Wo }),
    });
}
function Z(e) {
    var t, n, a;
    let c,
        {
            sound: m,
            channel: h,
            containerClassName: x,
            className: p,
            focused: E,
            forceSecondaryActions: y = !1,
            interactive: _ = !0,
            enableSecondaryActions: S = !1,
            suppressPlaySound: O,
            onMouseEnter: G,
            onSelectItem: M,
            analyticsLocations: P,
            buttonOverlay: w = B.If.PLAY,
            showLockForDisabledSound: L = !0,
            inNitroLockedSection: U = !1,
            isAnimated: F = !0,
            isPlayingSoundOverride: $,
            isSoundmoji: Z,
            soundmojiVisualEffectRef: ee,
            tooltipOverride: et,
            isNew: en = !1,
            ref: el,
            ...es
        } = e,
        { name: ea, emojiId: ei, emojiName: er } = m,
        eo = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        eu = (0, W.v)(m, h?.guild_id),
        {
            playSoundboardSound: ec,
            previewSound: ed,
            isPlayingSound: em,
        } = (0, z.A)(
            m,
            h?.id ?? null,
            (Z ? k.HO.getSetting() : k.dG.getSetting()?.volume) ?? 100,
            !Z && h?.isVocal() ? J.a.VOICE : J.a.DEFAULT,
        ),
        { createMultipleConfettiAt: eh } = s.useContext(A.x),
        ex = s.useRef(null),
        ep =
            ((t = m.soundId),
            (n = ex.current),
            s.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        ej = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        ef = s.useRef(0.01),
        eg = s.useRef(new u.IX()),
        ev = "1" === m.soundId,
        eN = `sound-${m.soundId}`,
        eI = (0, r.rm)(eN),
        eb = null != ei || null != er,
        eE = !(0, V.Ir)(eo, m, h) && !Z,
        eA = y || (S && !eE),
        eC = C.LW.useStore().bottomPosition ?? 0,
        eT = ex.current?.getBoundingClientRect().bottom ?? 0,
        [ey, e_] = s.useState(!1),
        eS = s.useCallback(() => {
            e_(!0);
        }, []),
        eO = s.useCallback(() => {
            e_(!1);
        }, []),
        eR = eE && L;
    function eG(e) {
        (ev &&
            !ej &&
            ((ef.current = Math.min(ef.current + 0.01, 0.1)),
            Math.random() < ef.current && eh(ep.x, ep.y, void 0, void 0, { sprite: H.dR })),
        null != M)
            ? M(e)
            : O || ec(P);
    }
    let eM = (0, l.jsx)("div", {
        onMouseEnter: eS,
        onMouseLeave: eO,
        children: Y({ sound: m, previewSound: ed, disabled: eE && !y, analyticsLocations: P }),
    });
    function eD(e) {
        return O || eE
            ? eR
                ? (0, l.jsx)(f.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: i()(q.C4, q.hz, e, { [q.hn]: eb }),
                  })
                : null
            : (0, l.jsx)(j.PlayIcon, { size: "xs", color: "currentColor", className: i()(q.C4, e) });
    }
    let ek = (0, l.jsx)("div", {
        onMouseEnter: eS,
        onMouseLeave: eO,
        children: (0, l.jsx)(X, { sound: m, disabled: !_ && !y }),
    });
    s.useEffect(() => {
        let e = eg.current;
        return (
            ev &&
                e.start(1e3, () => {
                    ef.current = Math.max(ef.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [ev]);
    let eP =
            ((a = ex.current),
            null == (c = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: c.width, height: c.height }),
        ew = K.intl.formatToPlainString(K.t.tuMUJ2, { emojiName: m.emojiName, soundName: m.name });
    return (0, l.jsxs)("li", {
        ref: el,
        className: i()(q.H, x),
        onMouseEnter: G,
        children: [
            (0, l.jsx)(d.m, {
                "aria-label": null != et ? m.name : void 0,
                __unsupportedReactNodeAsText: et ?? m.name,
                position: eT + 50 > eC ? "top" : "bottom",
                shouldShow: !ey,
                delay: 500,
                children: (0, l.jsxs)(N.s, {
                    ...es,
                    buttonProps: { ...eI, id: eN, role: "button" },
                    "aria-label": en ? `${ew}, ${K.intl.string(K.t.y2b7CA)}` : ew,
                    className: i()(
                        q.aG,
                        {
                            [q.CS]: F,
                            [q.he]: $ ?? em,
                            [q.ju]: O,
                            [q.wT]: _,
                            [q.$9]: !_ && !y,
                            [q.Au]: eE && !y,
                            [q.fx]: !_ && y,
                            [q.in]: _ && E,
                            [q.ox]: en,
                        },
                        p,
                    ),
                    onClick: (e) => {
                        eG?.(e);
                    },
                    onContextMenu: S && !eE ? eu : void 0,
                    children: [
                        (0, l.jsxs)("div", {
                            className: i()(q.KM, { [q.hn]: eb }),
                            "aria-hidden": !0,
                            ref: ex,
                            children: [
                                eb && (0, l.jsx)(I.A, { emojiId: ei, emojiName: er, className: q.Zg }),
                                (0, l.jsx)(v.E, {
                                    variant: "body-xs/medium",
                                    color: _ ? void 0 : "text-muted",
                                    className: i()(q.TW, { [q.hn]: eb }),
                                    children: ea,
                                }),
                            ],
                        }),
                        en && !ej && (0, l.jsx)("span", { className: q.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (w) {
                                case B.If.ADD:
                                    return (0, l.jsxs)("div", {
                                        className: q.ec,
                                        children: [
                                            (0, l.jsx)("div", { className: q.LQ }),
                                            (0, l.jsxs)("div", {
                                                className: q.O5,
                                                children: [
                                                    eM,
                                                    (0, l.jsxs)("div", {
                                                        className: q.c9,
                                                        children: [
                                                            (0, l.jsx)(g.PlusSmallIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                className: q.y_,
                                                            }),
                                                            (0, l.jsx)(v.E, {
                                                                variant: "body-xs/medium",
                                                                color: "text-strong",
                                                                children: K.intl.string(K.t.QqqXLY),
                                                            }),
                                                        ],
                                                    }),
                                                    eA && ek,
                                                ],
                                            }),
                                        ],
                                    });
                                case B.If.NONE:
                                    return null;
                                case B.If.PLAY:
                                case B.If.SOUNDMOJI:
                                default:
                                    return eR && !U
                                        ? (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", { className: q.LQ }),
                                                  eD(q.B3),
                                                  (0, l.jsx)("div", {
                                                      className: q.d7,
                                                      children: (0, l.jsxs)("div", {
                                                          className: q.O5,
                                                          children: [eA && eM, eA && ek],
                                                      }),
                                                  }),
                                              ],
                                          })
                                        : (0, l.jsxs)("div", {
                                              className: q.d7,
                                              children: [
                                                  (0, l.jsx)("div", { className: i()({ [q.LQ]: !O }) }),
                                                  (0, l.jsx)("div", {
                                                      className: q.O5,
                                                      children:
                                                          w === B.If.SOUNDMOJI
                                                              ? (0, l.jsx)(T.Ay, {
                                                                    sound: m,
                                                                    channel: h,
                                                                    setTooltipShowing: e_,
                                                                    renderSoundButton: Q,
                                                                })
                                                              : (0, l.jsxs)(l.Fragment, {
                                                                    children: [eA && eM, eD(), eA && ek],
                                                                }),
                                                  }),
                                              ],
                                          });
                            }
                        })(),
                    ],
                }),
            }),
            !m.available &&
                (0, l.jsx)(d.m, {
                    text: K.intl.string(K.t.MDOXJR),
                    shouldShow: !ey,
                    children: (0, l.jsx)("div", {
                        className: q.ET,
                        children: !U && (0, l.jsxs)("div", { className: q.ld, children: [eM, ek] }),
                    }),
                }),
            !0 === Z && (0, l.jsx)(D, { sound: m, containerDimensions: eP, ref: ee }),
        ],
    });
}
function Q(e) {
    return (0, l.jsx)(Z, { ...e });
}
let ee = Z;
