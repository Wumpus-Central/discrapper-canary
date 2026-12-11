n.d(t, { PI: () => Q, dT: () => q, Ay: () => en });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(837381),
    o = n(855986),
    d = n(451988),
    c = n(646514),
    u = n(866665),
    _ = n(939249),
    E = n(342073),
    A = n(27232),
    f = n(505930),
    h = n(194261),
    I = n(782134),
    p = n(307301),
    m = n(834730),
    g = n(890856),
    T = n(565645),
    S = n(775602),
    N = n(688810),
    C = n(21161),
    O = n(850992),
    R = n(456086),
    y = n(435558),
    L = n(115560),
    b = n(716365),
    D = n(407781),
    v = n(287809),
    P = n(194486),
    M = n(178226);
function U(e) {
    let { sound: t, containerDimensions: n, ref: a } = e,
        s = (0, o.bG)([v.default], () => v.default.getCurrentUser()),
        l = (0, o.bG)([S.Ay], () => S.Ay.useReducedMotion),
        [d, c] = r.useState([]),
        u = d.length < 50,
        _ = t?.emojiId != null || t?.emojiName != null,
        E = r.useCallback(() => {
            if (!l && u && _ && null != s) {
                let e = (0, b.Br)({ id: t.emojiId, name: t.emojiName ?? "", animated: !1 }),
                    n = null != t.emojiId,
                    i = P.B.PREMIUM,
                    r = (0, y.random)(b.Bf[i].length, !1),
                    a = { id: (0, L.A)(), animationId: r, animationType: i, shouldResize: n, url: e, userId: s.id };
                c((e) => [...e, a]);
            }
        }, [l, u, _, s, t]);
    r.useImperativeHandle(a, () => ({ addAnimation: E }));
    let A = r.useCallback((e) => {
        c((t) => {
            let n = [...t],
                i = n.findIndex((t) => t.id === e);
            return (n.splice(i, 1), n);
        });
    }, []);
    return l || !_
        ? null
        : (0, i.jsx)("div", {
              className: M.z,
              style: { width: n.width, height: n.height },
              children: d.map((e) => (0, i.jsx)(D.A, { containerDimensions: n, effect: e, onComplete: A }, e.id)),
          });
}
var w = n(253932),
    G = n(967198),
    x = n(129230),
    k = n(942875),
    F = n(796774),
    B = n(209932),
    V = n(807348),
    H = n(458976),
    j = n(792348),
    W = n(496502),
    Y = n(652215),
    K = n(77183),
    $ = n(257645),
    z = n(146587),
    X = n(948611);
function q(e) {
    let { disabled: t = !1, onClick: n, text: r, children: a, tooltipPosition: l = "top", ref: o } = e;
    return (0, i.jsx)(u.m, {
        text: r,
        position: l,
        children: (0, i.jsx)(_.D, {
            innerRef: o,
            "aria-label": r,
            className: s()(X.zr, { [X.$9]: t }),
            onClick: n,
            children: a,
        }),
    });
}
function Q(e) {
    let { sound: t, previewSound: n, disabled: r = !1, tooltipPosition: a = "top", analyticsLocations: s } = e,
        l = (0, k._9)(t),
        d = (0, o.bG)([G.A], () => G.A.getGuildId()),
        c = (0, i.jsx)(E.WaveformIcon, { size: "md", color: "currentColor", className: X.Wo });
    return (0, i.jsx)(q, {
        tooltipPosition: a,
        disabled: r,
        onClick: function (e) {
            (x.default.track(Y.HAw.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, {
                sound_id: t.soundId,
                sound_name: t.name,
                sound_guild_id: t.guildId,
                location_guild_id: d,
                location_stack: s,
            }),
                e.stopPropagation(),
                e.currentTarget.blur(),
                n());
        },
        text: z.intl.formatToPlainString(z.t["/8fYO5"], { emojiName: t.emojiName, soundName: l }),
        children: c,
    });
}
function Z(e) {
    let { sound: t, disabled: n = !1 } = e,
        a = (0, k._9)(t),
        { analyticsLocations: l } = (0, N.Ay)(),
        d = (0, o.bG)([B.A], () => B.A.isFavoriteSound(t.soundId), [t.soundId]),
        u = r.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.currentTarget.blur(),
                    d
                        ? (0, F.eS)(t.soundId)
                        : ((0, H.Ni)({ sound: t, location: { ...l, object: Y.ZSU.SOUNDBOARD_SOUND } }),
                          (0, F.Rp)(t.soundId)));
            },
            [d, t, l],
        );
    return (0, i.jsx)(q, {
        disabled: n,
        onClick: u,
        text: z.intl.formatToPlainString(d ? z.t.lQLsjc : z.t.Y5DOs4, { emojiName: t.emojiName, soundName: a }),
        children: d
            ? (0, i.jsx)(A.StarIcon, {
                  size: "xs",
                  className: s()(X.Wo, X.gj),
                  color: c.A.unsafe_rawColors.PLATFORM_GOLD.css,
              })
            : (0, i.jsx)(f.StarOutlineIcon, { size: "xs", color: "currentColor", className: X.Wo }),
    });
}
function J(e) {
    let { inline: t = !1 } = e;
    return (0, i.jsx)("span", {
        className: s()(X.NE, { [X.AL]: t }),
        "aria-hidden": !0,
        children: (0, i.jsx)(h.LockIcon, {
            size: "custom",
            color: "currentColor",
            width: 10,
            height: 10,
            className: X.aQ,
        }),
    });
}
function ee(e) {
    var t, n, a;
    let c,
        {
            sound: _,
            channel: E,
            containerClassName: A,
            className: f,
            focused: N,
            forceSecondaryActions: y = !1,
            interactive: L = !0,
            enableSecondaryActions: b = !1,
            suppressPlaySound: D,
            onMouseEnter: P,
            onSelectItem: M,
            analyticsLocations: G,
            buttonOverlay: x = V.If.PLAY,
            showLockForDisabledSound: F = !0,
            inNitroLockedSection: B = !1,
            isAnimated: Y = !0,
            isPlayingSoundOverride: q,
            isSoundmoji: ee,
            soundmojiVisualEffectRef: en,
            tooltipOverride: ei,
            isNew: er = !1,
            lockStyle: ea = "overlay",
            ref: es,
            ...el
        } = e,
        { emojiId: eo, emojiName: ed } = _,
        ec = (0, k.LS)(_),
        eu = (0, k._9)(_),
        e_ = (0, o.bG)([v.default], () => v.default.getCurrentUser()),
        eE = (0, W.v)(_, E?.guild_id),
        {
            playSoundboardSound: eA,
            previewSound: ef,
            isPlayingSound: eh,
        } = (0, j.A)(
            _,
            E?.id ?? null,
            (ee ? w.HO.getSetting() : w.dG.getSetting()?.volume) ?? 100,
            !ee && E?.isVocal() ? $.a.VOICE : $.a.DEFAULT,
        ),
        { createMultipleConfettiAt: eI } = r.useContext(C.x),
        ep = r.useRef(null),
        em =
            ((t = _.soundId),
            (n = ep.current),
            r.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        eg = (0, o.bG)([S.Ay], () => S.Ay.useReducedMotion),
        eT = r.useRef(0.01),
        eS = r.useRef(new d.IX()),
        eN = "1" === _.soundId,
        eC = `sound-${_.soundId}`,
        eO = (0, l.rm)(eC),
        eR = null != eo || null != ed,
        ey = !(0, H.Ir)(e_, _, E) && !ee,
        eL = y || (b && !ey),
        eb = O.LW.useStore().bottomPosition ?? 0,
        eD = ep.current?.getBoundingClientRect().bottom ?? 0,
        [ev, eP] = r.useState(!1),
        eM = r.useCallback(() => {
            eP(!0);
        }, []),
        eU = r.useCallback(() => {
            eP(!1);
        }, []),
        ew = ey && F,
        eG = "badge" === ea && (ew || B);
    function ex(e) {
        (eN &&
            !eg &&
            ((eT.current = Math.min(eT.current + 0.01, 0.1)),
            Math.random() < eT.current && eI(em.x, em.y, void 0, void 0, { sprite: K.dR })),
        null != M)
            ? M(e)
            : D || eA(G);
    }
    let ek = (0, i.jsx)("div", {
        onMouseEnter: eM,
        onMouseLeave: eU,
        children: Q({ sound: _, previewSound: ef, disabled: ey && !y, analyticsLocations: G }),
    });
    function eF(e) {
        return D || ey
            ? ew
                ? (0, i.jsx)(h.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: s()(X.C4, X.hz, e, { [X.hn]: eR }),
                  })
                : null
            : (0, i.jsx)(I.PlayIcon, { size: "xs", color: "currentColor", className: s()(X.C4, e) });
    }
    let eB = (0, i.jsx)("div", {
        onMouseEnter: eM,
        onMouseLeave: eU,
        children: (0, i.jsx)(Z, { sound: _, disabled: !L && !y }),
    });
    r.useEffect(() => {
        let e = eS.current;
        return (
            eN &&
                e.start(1e3, () => {
                    eT.current = Math.max(eT.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [eN]);
    let eV =
            ((a = ep.current),
            null == (c = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: c.width, height: c.height }),
        eH = z.intl.formatToPlainString(z.t.tuMUJ2, { emojiName: _.emojiName, soundName: eu });
    return (0, i.jsxs)("li", {
        ref: es,
        className: s()(X.H, A),
        onMouseEnter: P,
        children: [
            (0, i.jsx)(u.m, {
                "aria-label": null != ei ? eu : void 0,
                __unsupportedReactNodeAsText: ei ?? eu,
                position: eD + 50 > eb ? "top" : "bottom",
                shouldShow: !ev,
                delay: 500,
                children: (0, i.jsxs)(g.s, {
                    ...el,
                    buttonProps: { ...eO, id: eC, role: "button" },
                    "aria-label": er ? `${eH}, ${z.intl.string(z.t.y2b7CA)}` : eH,
                    className: s()(
                        X.aG,
                        {
                            [X.CS]: Y,
                            [X.he]: q ?? eh,
                            [X.ju]: D,
                            [X.wT]: L,
                            [X.$9]: !L && !y,
                            [X.Au]: ey && !y,
                            [X.fx]: !L && y,
                            [X.in]: L && N,
                            [X.ox]: er,
                        },
                        f,
                    ),
                    onClick: (e) => {
                        ex?.(e);
                    },
                    onContextMenu: !b || ey || ec ? void 0 : eE,
                    children: [
                        (0, i.jsxs)("div", {
                            className: s()(X.KM, { [X.hn]: eR, [X.o6]: eG }),
                            "aria-hidden": !0,
                            ref: ep,
                            children: [
                                eR && eG
                                    ? (0, i.jsxs)("span", {
                                          className: X.kV,
                                          children: [
                                              (0, i.jsx)(T.A, { emojiId: eo, emojiName: ed, className: X.Zg }),
                                              (0, i.jsx)(J, {}),
                                          ],
                                      })
                                    : eR
                                      ? (0, i.jsx)(T.A, { emojiId: eo, emojiName: ed, className: X.Zg })
                                      : eG
                                        ? (0, i.jsx)(J, { inline: !0 })
                                        : null,
                                (0, i.jsx)(m.E, {
                                    variant: "body-xs/medium",
                                    color: L ? void 0 : "text-muted",
                                    className: s()(X.TW, { [X.hn]: eR }),
                                    children: eu,
                                }),
                            ],
                        }),
                        er && !eg && (0, i.jsx)("span", { className: X.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (x) {
                                case V.If.ADD:
                                    return (0, i.jsxs)("div", {
                                        className: X.ec,
                                        children: [
                                            (0, i.jsx)("div", { className: X.LQ }),
                                            (0, i.jsxs)("div", {
                                                className: X.O5,
                                                children: [
                                                    ek,
                                                    (0, i.jsxs)("div", {
                                                        className: X.c9,
                                                        children: [
                                                            (0, i.jsx)(p.PlusSmallIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                className: X.y_,
                                                            }),
                                                            (0, i.jsx)(m.E, {
                                                                variant: "body-xs/medium",
                                                                color: "text-strong",
                                                                children: z.intl.string(z.t.QqqXLY),
                                                            }),
                                                        ],
                                                    }),
                                                    eL && eB,
                                                ],
                                            }),
                                        ],
                                    });
                                case V.If.NONE:
                                    return null;
                                case V.If.PLAY:
                                case V.If.SOUNDMOJI:
                                default:
                                    return ew && !B && "overlay" === ea
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", { className: X.LQ }),
                                                  eF(X.B3),
                                                  (0, i.jsx)("div", {
                                                      className: X.d7,
                                                      children: (0, i.jsxs)("div", {
                                                          className: X.O5,
                                                          children: [eL && ek, eL && eB],
                                                      }),
                                                  }),
                                              ],
                                          })
                                        : (0, i.jsxs)("div", {
                                              className: X.d7,
                                              children: [
                                                  (0, i.jsx)("div", { className: s()({ [X.LQ]: !D }) }),
                                                  (0, i.jsx)("div", {
                                                      className: X.O5,
                                                      children:
                                                          x === V.If.SOUNDMOJI
                                                              ? (0, i.jsx)(R.Ay, {
                                                                    sound: _,
                                                                    channel: E,
                                                                    setTooltipShowing: eP,
                                                                    renderSoundButton: et,
                                                                })
                                                              : (0, i.jsxs)(i.Fragment, {
                                                                    children: [eL && ek, eF(), eL && eB],
                                                                }),
                                                  }),
                                              ],
                                          });
                            }
                        })(),
                    ],
                }),
            }),
            !_.available &&
                !ec &&
                (0, i.jsx)(u.m, {
                    text: z.intl.string(z.t.MDOXJR),
                    shouldShow: !ev,
                    children: (0, i.jsx)("div", {
                        className: X.ET,
                        children: !B && (0, i.jsxs)("div", { className: X.ld, children: [ek, eB] }),
                    }),
                }),
            !0 === ee && (0, i.jsx)(U, { sound: _, containerDimensions: eV, ref: en }),
        ],
    });
}
function et(e) {
    return (0, i.jsx)(ee, { ...e });
}
let en = ee;
