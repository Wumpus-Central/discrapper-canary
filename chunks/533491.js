n.d(t, { PI: () => Y, dT: () => q, Ay: () => ee });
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
    x = n(342073),
    h = n(27232),
    p = n(505930),
    j = n(782134),
    g = n(194261),
    v = n(307301),
    f = n(834730),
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
    M = n(194486),
    G = n(178226);
function k(e) {
    let { sound: t, containerDimensions: n, ref: a } = e,
        i = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        r = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        [u, c] = s.useState([]),
        d = u.length < 50,
        m = t?.emojiId != null || t?.emojiName != null,
        x = s.useCallback(() => {
            if (!r && d && m && null != i) {
                let e = (0, S.Br)({ id: t.emojiId, name: t.emojiName ?? "", animated: !1 }),
                    n = null != t.emojiId,
                    l = M.B.PREMIUM,
                    s = (0, y.random)(S.Bf[l].length, !1),
                    a = { id: (0, _.A)(), animationId: s, animationType: l, shouldResize: n, url: e, userId: i.id };
                c((e) => [...e, a]);
            }
        }, [r, d, m, i, t]);
    s.useImperativeHandle(a, () => ({ addAnimation: x }));
    let h = s.useCallback((e) => {
        c((t) => {
            let n = [...t],
                l = n.findIndex((t) => t.id === e);
            return (n.splice(l, 1), n);
        });
    }, []);
    return r || !m
        ? null
        : (0, l.jsx)("div", {
              className: G.z,
              style: { width: n.width, height: n.height },
              children: u.map((e) => (0, l.jsx)(O.A, { containerDimensions: n, effect: e, onComplete: h }, e.id)),
          });
}
var P = n(253932),
    D = n(967198),
    w = n(129230),
    L = n(796774),
    U = n(209932),
    B = n(807348),
    z = n(458976),
    V = n(792348),
    W = n(496502),
    F = n(652215),
    H = n(77183),
    J = n(257645),
    K = n(792996),
    $ = n(948611);
function q(e) {
    let { disabled: t = !1, onClick: n, text: s, children: a, tooltipPosition: r = "top", ref: o } = e;
    return (0, l.jsx)(d.m, {
        text: s,
        position: r,
        children: (0, l.jsx)(m.D, {
            innerRef: o,
            "aria-label": s,
            className: i()($.zr, { [$.$9]: t }),
            onClick: n,
            children: a,
        }),
    });
}
function Y(e) {
    let { sound: t, previewSound: n, disabled: s = !1, tooltipPosition: a = "top", analyticsLocations: i } = e,
        r = (0, o.bG)([D.A], () => D.A.getGuildId()),
        u = (0, l.jsx)(x.WaveformIcon, { size: "md", color: "currentColor", className: $.Wo });
    return (0, l.jsx)(q, {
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
                        : ((0, z.Ni)({ sound: t, location: { ...a, object: F.ZSU.SOUNDBOARD_SOUND } }),
                          (0, L.Rp)(t.soundId)));
            },
            [r, t, a],
        );
    return (0, l.jsx)(q, {
        disabled: n,
        onClick: u,
        text: K.intl.formatToPlainString(r ? K.t.lQLsjc : K.t.Y5DOs4, { emojiName: t.emojiName, soundName: t.name }),
        children: r
            ? (0, l.jsx)(h.StarIcon, {
                  size: "xs",
                  className: i()($.Wo, $.gj),
                  color: c.A.unsafe_rawColors.PLATFORM_GOLD.css,
              })
            : (0, l.jsx)(p.StarOutlineIcon, { size: "xs", color: "currentColor", className: $.Wo }),
    });
}
function Z(e) {
    var t, n, a;
    let c,
        {
            sound: m,
            channel: x,
            containerClassName: h,
            className: p,
            focused: E,
            forceSecondaryActions: y = !1,
            interactive: _ = !0,
            enableSecondaryActions: S = !1,
            suppressPlaySound: O,
            onMouseEnter: M,
            onSelectItem: G,
            analyticsLocations: D,
            buttonOverlay: w = B.If.PLAY,
            showLockForDisabledSound: L = !0,
            inNitroLockedSection: U = !1,
            isAnimated: F = !0,
            isPlayingSoundOverride: q,
            isSoundmoji: Z,
            soundmojiVisualEffectRef: ee,
            tooltipOverride: et,
            isNew: en = !1,
            ref: el,
            ...es
        } = e,
        { name: ea, emojiId: ei, emojiName: er } = m,
        eo = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        eu = (0, W.v)(m, x?.guild_id),
        {
            playSoundboardSound: ec,
            previewSound: ed,
            isPlayingSound: em,
        } = (0, V.A)(
            m,
            x?.id ?? null,
            (Z ? P.HO.getSetting() : P.dG.getSetting()?.volume) ?? 100,
            !Z && x?.isVocal() ? J.a.VOICE : J.a.DEFAULT,
        ),
        { createMultipleConfettiAt: ex } = s.useContext(A.x),
        eh = s.useRef(null),
        ep =
            ((t = m.soundId),
            (n = eh.current),
            s.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        ej = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        eg = s.useRef(0.01),
        ev = s.useRef(new u.IX()),
        ef = "1" === m.soundId,
        eN = `sound-${m.soundId}`,
        eI = (0, r.rm)(eN),
        eb = null != ei || null != er,
        eE = !(0, z.Ir)(eo, m, x) && !Z,
        eA = y || (S && !eE),
        eC = C.LW.useStore().bottomPosition ?? 0,
        eT = eh.current?.getBoundingClientRect().bottom ?? 0,
        [ey, e_] = s.useState(!1),
        eS = s.useCallback(() => {
            e_(!0);
        }, []),
        eO = s.useCallback(() => {
            e_(!1);
        }, []),
        eR = eE && L;
    function eM(e) {
        (ef &&
            !ej &&
            ((eg.current = Math.min(eg.current + 0.01, 0.1)),
            Math.random() < eg.current && ex(ep.x, ep.y, void 0, void 0, { sprite: H.dR })),
        null != G)
            ? G(e)
            : O || ec(D);
    }
    let eG = (0, l.jsx)("div", {
        onMouseEnter: eS,
        onMouseLeave: eO,
        children: Y({ sound: m, previewSound: ed, disabled: eE && !y, analyticsLocations: D }),
    });
    function ek(e) {
        return O || eE
            ? eR
                ? (0, l.jsx)(g.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: i()($.C4, $.hz, e, { [$.hn]: eb }),
                  })
                : null
            : (0, l.jsx)(j.PlayIcon, { size: "xs", color: "currentColor", className: i()($.C4, e) });
    }
    let eP = (0, l.jsx)("div", {
        onMouseEnter: eS,
        onMouseLeave: eO,
        children: (0, l.jsx)(X, { sound: m, disabled: !_ && !y }),
    });
    s.useEffect(() => {
        let e = ev.current;
        return (
            ef &&
                e.start(1e3, () => {
                    eg.current = Math.max(eg.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [ef]);
    let eD =
            ((a = eh.current),
            null == (c = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: c.width, height: c.height }),
        ew = K.intl.formatToPlainString(K.t.tuMUJ2, { emojiName: m.emojiName, soundName: m.name });
    return (0, l.jsxs)("li", {
        ref: el,
        className: i()($.H, h),
        onMouseEnter: M,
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
                        $.aG,
                        {
                            [$.CS]: F,
                            [$.he]: q ?? em,
                            [$.ju]: O,
                            [$.wT]: _,
                            [$.$9]: !_ && !y,
                            [$.Au]: eE && !y,
                            [$.fx]: !_ && y,
                            [$.in]: _ && E,
                            [$.ox]: en,
                        },
                        p,
                    ),
                    onClick: (e) => {
                        eM?.(e);
                    },
                    onContextMenu: S && !eE ? eu : void 0,
                    children: [
                        (0, l.jsxs)("div", {
                            className: i()($.KM, { [$.hn]: eb }),
                            "aria-hidden": !0,
                            ref: eh,
                            children: [
                                eb && (0, l.jsx)(I.A, { emojiId: ei, emojiName: er, className: $.Zg }),
                                (0, l.jsx)(f.E, {
                                    variant: "body-xs/medium",
                                    color: _ ? void 0 : "text-muted",
                                    className: i()($.TW, { [$.hn]: eb }),
                                    children: ea,
                                }),
                            ],
                        }),
                        en && !ej && (0, l.jsx)("span", { className: $.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (w) {
                                case B.If.ADD:
                                    return (0, l.jsxs)("div", {
                                        className: $.ec,
                                        children: [
                                            (0, l.jsx)("div", { className: $.LQ }),
                                            (0, l.jsxs)("div", {
                                                className: $.O5,
                                                children: [
                                                    eG,
                                                    (0, l.jsxs)("div", {
                                                        className: $.c9,
                                                        children: [
                                                            (0, l.jsx)(v.PlusSmallIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                className: $.y_,
                                                            }),
                                                            (0, l.jsx)(f.E, {
                                                                variant: "body-xs/medium",
                                                                color: "text-strong",
                                                                children: K.intl.string(K.t.QqqXLY),
                                                            }),
                                                        ],
                                                    }),
                                                    eA && eP,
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
                                                  (0, l.jsx)("div", { className: $.LQ }),
                                                  ek($.B3),
                                                  (0, l.jsx)("div", {
                                                      className: $.d7,
                                                      children: (0, l.jsxs)("div", {
                                                          className: $.O5,
                                                          children: [eA && eG, eA && eP],
                                                      }),
                                                  }),
                                              ],
                                          })
                                        : (0, l.jsxs)("div", {
                                              className: $.d7,
                                              children: [
                                                  (0, l.jsx)("div", { className: i()({ [$.LQ]: !O }) }),
                                                  (0, l.jsx)("div", {
                                                      className: $.O5,
                                                      children:
                                                          w === B.If.SOUNDMOJI
                                                              ? (0, l.jsx)(T.Ay, {
                                                                    sound: m,
                                                                    channel: x,
                                                                    setTooltipShowing: e_,
                                                                    renderSoundButton: Q,
                                                                })
                                                              : (0, l.jsxs)(l.Fragment, {
                                                                    children: [eA && eG, ek(), eA && eP],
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
                        className: $.ET,
                        children: !U && (0, l.jsxs)("div", { className: $.ld, children: [eG, eP] }),
                    }),
                }),
            !0 === Z && (0, l.jsx)(k, { sound: m, containerDimensions: eD, ref: ee }),
        ],
    });
}
function Q(e) {
    return (0, l.jsx)(Z, { ...e });
}
let ee = Z;
