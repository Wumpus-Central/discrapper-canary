n.d(t, { PI: () => X, dT: () => Y, Ay: () => en });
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
    j = n(194261),
    g = n(782134),
    f = n(307301),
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
        [c, u] = s.useState([]),
        d = c.length < 50,
        m = t?.emojiId != null || t?.emojiName != null,
        h = s.useCallback(() => {
            if (!r && d && m && null != i) {
                let e = (0, S.Br)({ id: t.emojiId, name: t.emojiName ?? "", animated: !1 }),
                    n = null != t.emojiId,
                    l = G.B.PREMIUM,
                    s = (0, y.random)(S.Bf[l].length, !1),
                    a = { id: (0, _.A)(), animationId: s, animationType: l, shouldResize: n, url: e, userId: i.id };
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
    let { inline: t = !1 } = e;
    return (0, l.jsx)("span", {
        className: i()($.NE, { [$.AL]: t }),
        "aria-hidden": !0,
        children: (0, l.jsx)(j.LockIcon, {
            size: "custom",
            color: "currentColor",
            width: 10,
            height: 10,
            className: $.aQ,
        }),
    });
}
function ee(e) {
    var t, n, a;
    let u,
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
            buttonOverlay: w = V.If.PLAY,
            showLockForDisabledSound: U = !0,
            inNitroLockedSection: B = !1,
            isAnimated: H = !0,
            isPlayingSoundOverride: Y,
            isSoundmoji: ee,
            soundmojiVisualEffectRef: en,
            tooltipOverride: el,
            isNew: es = !1,
            lockStyle: ea = "overlay",
            ref: ei,
            ...er
        } = e,
        { emojiId: eo, emojiName: ec } = m,
        eu = (0, L.LS)(m),
        ed = (0, L._9)(m),
        em = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        eh = (0, F.v)(m, h?.guild_id),
        {
            playSoundboardSound: ex,
            previewSound: ep,
            isPlayingSound: ej,
        } = (0, W.A)(
            m,
            h?.id ?? null,
            (ee ? k.HO.getSetting() : k.dG.getSetting()?.volume) ?? 100,
            !ee && h?.isVocal() ? K.a.VOICE : K.a.DEFAULT,
        ),
        { createMultipleConfettiAt: eg } = s.useContext(A.x),
        ef = s.useRef(null),
        ev =
            ((t = m.soundId),
            (n = ef.current),
            s.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        eN = (0, o.bG)([b.Ay], () => b.Ay.useReducedMotion),
        eI = s.useRef(0.01),
        eb = s.useRef(new c.IX()),
        eE = "1" === m.soundId,
        eA = `sound-${m.soundId}`,
        eC = (0, r.rm)(eA),
        eT = null != eo || null != ec,
        ey = !(0, z.Ir)(em, m, h) && !ee,
        e_ = y || (S && !ey),
        eS = C.LW.useStore().bottomPosition ?? 0,
        eO = ef.current?.getBoundingClientRect().bottom ?? 0,
        [eR, eG] = s.useState(!1),
        eM = s.useCallback(() => {
            eG(!0);
        }, []),
        eD = s.useCallback(() => {
            eG(!1);
        }, []),
        ek = ey && U,
        eP = "badge" === ea && (ek || B);
    function ew(e) {
        (eE &&
            !eN &&
            ((eI.current = Math.min(eI.current + 0.01, 0.1)),
            Math.random() < eI.current && eg(ev.x, ev.y, void 0, void 0, { sprite: J.dR })),
        null != M)
            ? M(e)
            : O || ex(P);
    }
    let eL = (0, l.jsx)("div", {
        onMouseEnter: eM,
        onMouseLeave: eD,
        children: X({ sound: m, previewSound: ep, disabled: ey && !y, analyticsLocations: P }),
    });
    function eU(e) {
        return O || ey
            ? ek
                ? (0, l.jsx)(j.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: i()($.C4, $.hz, e, { [$.hn]: eT }),
                  })
                : null
            : (0, l.jsx)(g.PlayIcon, { size: "xs", color: "currentColor", className: i()($.C4, e) });
    }
    let eB = (0, l.jsx)("div", {
        onMouseEnter: eM,
        onMouseLeave: eD,
        children: (0, l.jsx)(Z, { sound: m, disabled: !_ && !y }),
    });
    s.useEffect(() => {
        let e = eb.current;
        return (
            eE &&
                e.start(1e3, () => {
                    eI.current = Math.max(eI.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [eE]);
    let eV =
            ((a = ef.current),
            null == (u = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: u.width, height: u.height }),
        ez = q.intl.formatToPlainString(q.t.tuMUJ2, { emojiName: m.emojiName, soundName: ed });
    return (0, l.jsxs)("li", {
        ref: ei,
        className: i()($.H, x),
        onMouseEnter: G,
        children: [
            (0, l.jsx)(d.m, {
                "aria-label": null != el ? ed : void 0,
                __unsupportedReactNodeAsText: el ?? ed,
                position: eO + 50 > eS ? "top" : "bottom",
                shouldShow: !eR,
                delay: 500,
                children: (0, l.jsxs)(N.s, {
                    ...er,
                    buttonProps: { ...eC, id: eA, role: "button" },
                    "aria-label": es ? `${ez}, ${q.intl.string(q.t.y2b7CA)}` : ez,
                    className: i()(
                        $.aG,
                        {
                            [$.CS]: H,
                            [$.he]: Y ?? ej,
                            [$.ju]: O,
                            [$.wT]: _,
                            [$.$9]: !_ && !y,
                            [$.Au]: ey && !y,
                            [$.fx]: !_ && y,
                            [$.in]: _ && E,
                            [$.ox]: es,
                        },
                        p,
                    ),
                    onClick: (e) => {
                        ew?.(e);
                    },
                    onContextMenu: !S || ey || eu ? void 0 : eh,
                    children: [
                        (0, l.jsxs)("div", {
                            className: i()($.KM, { [$.hn]: eT, [$.o6]: eP }),
                            "aria-hidden": !0,
                            ref: ef,
                            children: [
                                eT && eP
                                    ? (0, l.jsxs)("span", {
                                          className: $.kV,
                                          children: [
                                              (0, l.jsx)(I.A, { emojiId: eo, emojiName: ec, className: $.Zg }),
                                              (0, l.jsx)(Q, {}),
                                          ],
                                      })
                                    : eT
                                      ? (0, l.jsx)(I.A, { emojiId: eo, emojiName: ec, className: $.Zg })
                                      : eP
                                        ? (0, l.jsx)(Q, { inline: !0 })
                                        : null,
                                (0, l.jsx)(v.E, {
                                    variant: "body-xs/medium",
                                    color: _ ? void 0 : "text-muted",
                                    className: i()($.TW, { [$.hn]: eT }),
                                    children: ed,
                                }),
                            ],
                        }),
                        es && !eN && (0, l.jsx)("span", { className: $.wO, "aria-hidden": !0 }),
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
                                                    eL,
                                                    (0, l.jsxs)("div", {
                                                        className: $.c9,
                                                        children: [
                                                            (0, l.jsx)(f.PlusSmallIcon, {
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
                                                    e_ && eB,
                                                ],
                                            }),
                                        ],
                                    });
                                case V.If.NONE:
                                    return null;
                                case V.If.PLAY:
                                case V.If.SOUNDMOJI:
                                default:
                                    return ek && !B && "overlay" === ea
                                        ? (0, l.jsxs)(l.Fragment, {
                                              children: [
                                                  (0, l.jsx)("div", { className: $.LQ }),
                                                  eU($.B3),
                                                  (0, l.jsx)("div", {
                                                      className: $.d7,
                                                      children: (0, l.jsxs)("div", {
                                                          className: $.O5,
                                                          children: [e_ && eL, e_ && eB],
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
                                                                    setTooltipShowing: eG,
                                                                    renderSoundButton: et,
                                                                })
                                                              : (0, l.jsxs)(l.Fragment, {
                                                                    children: [e_ && eL, eU(), e_ && eB],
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
                !eu &&
                (0, l.jsx)(d.m, {
                    text: q.intl.string(q.t.MDOXJR),
                    shouldShow: !eR,
                    children: (0, l.jsx)("div", {
                        className: $.ET,
                        children: !B && (0, l.jsxs)("div", { className: $.ld, children: [eL, eB] }),
                    }),
                }),
            !0 === ee && (0, l.jsx)(D, { sound: m, containerDimensions: eV, ref: en }),
        ],
    });
}
function et(e) {
    return (0, l.jsx)(ee, { ...e });
}
let en = ee;
