n.d(t, { PI: () => X, dT: () => Y, Ay: () => et });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(837381),
    o = n(855986),
    c = n(451988),
    u = n(646514),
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
    _ = n(435558),
    y = n(115560),
    S = n(716365),
    O = n(407781),
    R = n(287809),
    G = n(194486),
    M = n(178226);
function D(e) {
    let { sound: t, containerDimensions: n, ref: a } = e,
        i = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        r = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        [c, u] = s.useState([]),
        d = c.length < 50,
        m = t?.emojiId != null || t?.emojiName != null,
        h = s.useCallback(() => {
            if (!r && d && m && null != i) {
                let e = (0, S.Br)({ id: t.emojiId, name: t.emojiName ?? "", animated: !1 }),
                    n = null != t.emojiId,
                    l = G.B.PREMIUM,
                    s = (0, _.random)(S.Bf[l].length, !1),
                    a = { id: (0, y.A)(), animationId: s, animationType: l, shouldResize: n, url: e, userId: i.id };
                u((e) => [...e, a]);
            }
        }, [r, d, m, i, t]);
    s.useImperativeHandle(a, () => ({ addAnimation: h }));
    let x = s.useCallback((e) => {
        u((t) => {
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
              children: c.map((e) => (0, l.jsx)(O.A, { containerDimensions: n, effect: e, onComplete: x }, e.id)),
          });
}
var k = n(253932),
    P = n(967198),
    w = n(129230),
    L = n(942875),
    U = n(796774),
    B = n(209932),
    V = n(807348),
    z = n(458976),
    W = n(792348),
    F = n(496502),
    H = n(652215),
    J = n(77183),
    K = n(257645),
    q = n(792996),
    $ = n(948611);
function Y(e) {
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
function X(e) {
    let { sound: t, previewSound: n, disabled: s = !1, tooltipPosition: a = "top", analyticsLocations: i } = e,
        r = (0, L._9)(t),
        c = (0, o.bG)([P.A], () => P.A.getGuildId()),
        u = (0, l.jsx)(h.WaveformIcon, { size: "md", color: "currentColor", className: $.Wo });
    return (0, l.jsx)(Y, {
        tooltipPosition: a,
        disabled: s,
        onClick: function (e) {
            (w.default.track(H.HAw.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, {
                sound_id: t.soundId,
                sound_name: t.name,
                sound_guild_id: t.guildId,
                location_guild_id: c,
                location_stack: i,
            }),
                e.stopPropagation(),
                e.currentTarget.blur(),
                n());
        },
        text: q.intl.formatToPlainString(q.t["/8fYO5"], { emojiName: t.emojiName, soundName: r }),
        children: u,
    });
}
function Z(e) {
    let { sound: t, disabled: n = !1 } = e,
        a = (0, L._9)(t),
        { analyticsLocations: r } = (0, E.Ay)(),
        c = (0, o.bG)([B.A], () => B.A.isFavoriteSound(t.soundId), [t.soundId]),
        d = s.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.currentTarget.blur(),
                    c
                        ? (0, U.eS)(t.soundId)
                        : ((0, z.Ni)({ sound: t, location: { ...r, object: H.ZSU.SOUNDBOARD_SOUND } }),
                          (0, U.Rp)(t.soundId)));
            },
            [c, t, r],
        );
    return (0, l.jsx)(Y, {
        disabled: n,
        onClick: d,
        text: q.intl.formatToPlainString(c ? q.t.lQLsjc : q.t.Y5DOs4, { emojiName: t.emojiName, soundName: a }),
        children: c
            ? (0, l.jsx)(x.StarIcon, {
                  size: "xs",
                  className: i()($.Wo, $.gj),
                  color: u.A.unsafe_rawColors.PLATFORM_GOLD.css,
              })
            : (0, l.jsx)(p.StarOutlineIcon, { size: "xs", color: "currentColor", className: $.Wo }),
    });
}
function Q(e) {
    var t, n, a;
    let u,
        {
            sound: m,
            channel: h,
            containerClassName: x,
            className: p,
            focused: E,
            forceSecondaryActions: _ = !1,
            interactive: y = !0,
            enableSecondaryActions: S = !1,
            suppressPlaySound: O,
            onMouseEnter: G,
            onSelectItem: M,
            analyticsLocations: P,
            buttonOverlay: w = V.If.PLAY,
            showLockForDisabledSound: U = !0,
            inNitroLockedSection: B = !1,
            isAnimated: H = !0,
            isPlayingSoundOverride: Y,
            isSoundmoji: Q,
            soundmojiVisualEffectRef: et,
            tooltipOverride: en,
            isNew: el = !1,
            ref: es,
            ...ea
        } = e,
        { emojiId: ei, emojiName: er } = m,
        eo = (0, L.LS)(m),
        ec = (0, L._9)(m),
        eu = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        ed = (0, F.v)(m, h?.guild_id),
        {
            playSoundboardSound: em,
            previewSound: eh,
            isPlayingSound: ex,
        } = (0, W.A)(
            m,
            h?.id ?? null,
            (Q ? k.HO.getSetting() : k.dG.getSetting()?.volume) ?? 100,
            !Q && h?.isVocal() ? K.a.VOICE : K.a.DEFAULT,
        ),
        { createMultipleConfettiAt: ep } = s.useContext(A.x),
        ej = s.useRef(null),
        ef =
            ((t = m.soundId),
            (n = ej.current),
            s.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        eg = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        ev = s.useRef(0.01),
        eN = s.useRef(new c.IX()),
        eI = "1" === m.soundId,
        eb = `sound-${m.soundId}`,
        eE = (0, r.rm)(eb),
        eA = null != ei || null != er,
        eC = !(0, z.Ir)(eu, m, h) && !Q,
        eT = _ || (S && !eC),
        e_ = C.LW.useStore().bottomPosition ?? 0,
        ey = ej.current?.getBoundingClientRect().bottom ?? 0,
        [eS, eO] = s.useState(!1),
        eR = s.useCallback(() => {
            eO(!0);
        }, []),
        eG = s.useCallback(() => {
            eO(!1);
        }, []),
        eM = eC && U;
    function eD(e) {
        (eI &&
            !eg &&
            ((ev.current = Math.min(ev.current + 0.01, 0.1)),
            Math.random() < ev.current && ep(ef.x, ef.y, void 0, void 0, { sprite: J.dR })),
        null != M)
            ? M(e)
            : O || em(P);
    }
    let ek = (0, l.jsx)("div", {
        onMouseEnter: eR,
        onMouseLeave: eG,
        children: X({ sound: m, previewSound: eh, disabled: eC && !_, analyticsLocations: P }),
    });
    function eP(e) {
        return O || eC
            ? eM
                ? (0, l.jsx)(f.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: i()($.C4, $.hz, e, { [$.hn]: eA }),
                  })
                : null
            : (0, l.jsx)(j.PlayIcon, { size: "xs", color: "currentColor", className: i()($.C4, e) });
    }
    let ew = (0, l.jsx)("div", {
        onMouseEnter: eR,
        onMouseLeave: eG,
        children: (0, l.jsx)(Z, { sound: m, disabled: !y && !_ }),
    });
    s.useEffect(() => {
        let e = eN.current;
        return (
            eI &&
                e.start(1e3, () => {
                    ev.current = Math.max(ev.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [eI]);
    let eL =
            ((a = ej.current),
            null == (u = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: u.width, height: u.height }),
        eU = q.intl.formatToPlainString(q.t.tuMUJ2, { emojiName: m.emojiName, soundName: ec });
    return (0, l.jsxs)("li", {
        ref: es,
        className: i()($.H, x),
        onMouseEnter: G,
        children: [
            (0, l.jsx)(d.m, {
                "aria-label": null != en ? ec : void 0,
                __unsupportedReactNodeAsText: en ?? ec,
                position: ey + 50 > e_ ? "top" : "bottom",
                shouldShow: !eS,
                delay: 500,
                children: (0, l.jsxs)(N.s, {
                    ...ea,
                    buttonProps: { ...eE, id: eb, role: "button" },
                    "aria-label": el ? `${eU}, ${q.intl.string(q.t.y2b7CA)}` : eU,
                    className: i()(
                        $.aG,
                        {
                            [$.CS]: H,
                            [$.he]: Y ?? ex,
                            [$.ju]: O,
                            [$.wT]: y,
                            [$.$9]: !y && !_,
                            [$.Au]: eC && !_,
                            [$.fx]: !y && _,
                            [$.in]: y && E,
                            [$.ox]: el,
                        },
                        p,
                    ),
                    onClick: (e) => {
                        eD?.(e);
                    },
                    onContextMenu: !S || eC || eo ? void 0 : ed,
                    children: [
                        (0, l.jsxs)("div", {
                            className: i()($.KM, { [$.hn]: eA }),
                            "aria-hidden": !0,
                            ref: ej,
                            children: [
                                eA && (0, l.jsx)(I.A, { emojiId: ei, emojiName: er, className: $.Zg }),
                                (0, l.jsx)(v.E, {
                                    variant: "body-xs/medium",
                                    color: y ? void 0 : "text-muted",
                                    className: i()($.TW, { [$.hn]: eA }),
                                    children: ec,
                                }),
                            ],
                        }),
                        el && !eg && (0, l.jsx)("span", { className: $.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (w) {
                                case V.If.ADD:
                                    return (0, l.jsxs)("div", {
                                        className: $.ec,
                                        children: [
                                            (0, l.jsx)("div", { className: $.LQ }),
                                            (0, l.jsxs)("div", {
                                                className: $.O5,
                                                children: [
                                                    ek,
                                                    (0, l.jsxs)("div", {
                                                        className: $.c9,
                                                        children: [
                                                            (0, l.jsx)(g.PlusSmallIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                className: $.y_,
                                                            }),
                                                            (0, l.jsx)(v.E, {
                                                                variant: "body-xs/medium",
                                                                color: "text-strong",
                                                                children: q.intl.string(q.t.QqqXLY),
                                                            }),
                                                        ],
                                                    }),
                                                    eT && ew,
                                                ],
                                            }),
                                        ],
                                    });
                                case V.If.NONE:
                                    return null;
                                case V.If.PLAY:
                                case V.If.SOUNDMOJI:
                                default:
                                    return eM && !B
                                        ? (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", { className: $.LQ }),
                                                  eP($.B3),
                                                  (0, l.jsx)("div", {
                                                      className: $.d7,
                                                      children: (0, l.jsxs)("div", {
                                                          className: $.O5,
                                                          children: [eT && ek, eT && ew],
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
                                                          w === V.If.SOUNDMOJI
                                                              ? (0, l.jsx)(T.Ay, {
                                                                    sound: m,
                                                                    channel: h,
                                                                    setTooltipShowing: eO,
                                                                    renderSoundButton: ee,
                                                                })
                                                              : (0, l.jsxs)(l.Fragment, {
                                                                    children: [eT && ek, eP(), eT && ew],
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
                !eo &&
                (0, l.jsx)(d.m, {
                    text: q.intl.string(q.t.MDOXJR),
                    shouldShow: !eS,
                    children: (0, l.jsx)("div", {
                        className: $.ET,
                        children: !B && (0, l.jsxs)("div", { className: $.ld, children: [ek, ew] }),
                    }),
                }),
            !0 === Q && (0, l.jsx)(D, { sound: m, containerDimensions: eL, ref: et }),
        ],
    });
}
function ee(e) {
    return (0, l.jsx)(Q, { ...e });
}
let et = Q;
