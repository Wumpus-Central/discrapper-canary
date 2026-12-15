n.d(t, { PI: () => J, dT: () => Q, Ay: () => ei });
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
    x = n(942875),
    k = n(796774),
    F = n(209932),
    B = n(807348),
    V = n(316747),
    H = n(465351),
    j = n(895220),
    W = n(792348),
    Y = n(496502),
    K = n(652215),
    $ = n(77183),
    z = n(257645),
    X = n(146587),
    q = n(948611);
function Q(e) {
    let { disabled: t = !1, onClick: n, text: r, children: a, tooltipPosition: l = "top", ref: o } = e;
    return (0, i.jsx)(u.m, {
        text: r,
        position: l,
        children: (0, i.jsx)(_.D, {
            innerRef: o,
            "aria-label": r,
            className: s()(q.zr, { [q.$9]: t }),
            onClick: n,
            children: a,
        }),
    });
}
function J(e) {
    let {
            sound: t,
            previewSound: n,
            disabled: r = !1,
            tooltipPosition: a = "top",
            analyticsLocations: s,
            channel: l,
        } = e,
        d = (0, x._9)(t),
        c = (0, o.bG)([G.A], () => G.A.getGuildId()),
        u = (0, i.jsx)(E.WaveformIcon, { size: "md", color: "currentColor", className: q.Wo });
    return (0, i.jsx)(Q, {
        tooltipPosition: a,
        disabled: r,
        onClick: function (e) {
            ((0, H.A)({ sound: t, channel: l, location_stack: s, location_guild_id: c }),
                e.stopPropagation(),
                e.currentTarget.blur(),
                n());
        },
        text: X.intl.formatToPlainString(X.t["/8fYO5"], { emojiName: t.emojiName, soundName: d }),
        children: u,
    });
}
function Z(e) {
    let { sound: t, disabled: n = !1, section: a } = e,
        l = (0, x._9)(t),
        { analyticsLocations: d } = (0, N.Ay)(),
        u = (0, o.bG)([F.A], () => F.A.isFavoriteSound(t.soundId), [t.soundId]),
        _ = r.useCallback(
            (e) => {
                (e.stopPropagation(),
                    e.currentTarget.blur(),
                    u
                        ? (0, k.eS)(t.soundId)
                        : ((0, V.Ni)({ sound: t, location: { ...d, object: K.ZSU.SOUNDBOARD_SOUND }, section: a }),
                          (0, k.Rp)(t.soundId)));
            },
            [u, t, d, a],
        );
    return (0, i.jsx)(Q, {
        disabled: n,
        onClick: _,
        text: X.intl.formatToPlainString(u ? X.t.lQLsjc : X.t.Y5DOs4, { emojiName: t.emojiName, soundName: l }),
        children: u
            ? (0, i.jsx)(A.StarIcon, {
                  size: "xs",
                  className: s()(q.Wo, q.gj),
                  color: c.A.unsafe_rawColors.PLATFORM_GOLD.css,
              })
            : (0, i.jsx)(f.StarOutlineIcon, { size: "xs", color: "currentColor", className: q.Wo }),
    });
}
function ee(e) {
    let { inline: t = !1 } = e;
    return (0, i.jsx)("span", {
        className: s()(q.NE, { [q.AL]: t }),
        "aria-hidden": !0,
        children: (0, i.jsx)(h.LockIcon, {
            size: "custom",
            color: "currentColor",
            width: 10,
            height: 10,
            className: q.aQ,
        }),
    });
}
function et(e) {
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
            section: k,
            buttonOverlay: F = B.If.PLAY,
            showLockForDisabledSound: H = !0,
            inNitroLockedSection: K = !1,
            isAnimated: Q = !0,
            isPlayingSoundOverride: et,
            isSoundmoji: ei,
            soundmojiVisualEffectRef: er,
            tooltipOverride: ea,
            isNew: es = !1,
            lockStyle: el = "overlay",
            ref: eo,
            ...ed
        } = e,
        { emojiId: ec, emojiName: eu } = _,
        e_ = (0, x.LS)(_),
        eE = (0, x._9)(_),
        eA = (0, o.bG)([v.default], () => v.default.getCurrentUser()),
        ef = (0, j.O)("SoundButton") && E?.guild_id != null && !(0, V.do)(eA, _),
        eh = (0, Y.v)(_, E?.guild_id),
        {
            playSoundboardSound: eI,
            previewSound: ep,
            isPlayingSound: em,
        } = (0, W.A)(
            _,
            E?.id ?? null,
            (ei ? w.HO.getSetting() : w.dG.getSetting()?.volume) ?? 100,
            !ei && E?.isVocal() ? z.a.VOICE : z.a.DEFAULT,
        ),
        { createMultipleConfettiAt: eg } = r.useContext(C.x),
        eT = r.useRef(null),
        eS =
            ((t = _.soundId),
            (n = eT.current),
            r.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        eN = (0, o.bG)([S.Ay], () => S.Ay.useReducedMotion),
        eC = r.useRef(0.01),
        eO = r.useRef(new d.IX()),
        eR = "1" === _.soundId,
        ey = `sound-${_.soundId}`,
        eL = (0, l.rm)(ey),
        eb = null != ec || null != eu,
        eD = !(0, V.Ir)(eA, _, E) && !ei,
        ev = y || (b && !eD),
        eP = O.LW.useStore().bottomPosition ?? 0,
        eM = eT.current?.getBoundingClientRect().bottom ?? 0,
        [eU, ew] = r.useState(!1),
        eG = r.useCallback(() => {
            ew(!0);
        }, []),
        ex = r.useCallback(() => {
            ew(!1);
        }, []),
        ek = eD && H,
        eF = "badge" === el && (ek || K);
    function eB(e) {
        (eR &&
            !eN &&
            ((eC.current = Math.min(eC.current + 0.01, 0.1)),
            Math.random() < eC.current && eg(eS.x, eS.y, void 0, void 0, { sprite: $.dR })),
        null != M)
            ? M(e)
            : D || eI(G);
    }
    let eV = (0, i.jsx)("div", {
        onMouseEnter: eG,
        onMouseLeave: ex,
        children: J({ sound: _, previewSound: ep, disabled: eD && !y, analyticsLocations: G, channel: E }),
    });
    function eH(e) {
        return D || eD
            ? ek
                ? (0, i.jsx)(h.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: s()(q.C4, q.hz, e, { [q.hn]: eb }),
                  })
                : null
            : (0, i.jsx)(I.PlayIcon, { size: "xs", color: "currentColor", className: s()(q.C4, e) });
    }
    let ej = (0, i.jsx)("div", {
        onMouseEnter: eG,
        onMouseLeave: ex,
        children: (0, i.jsx)(Z, { sound: _, disabled: !L && !y, section: k }),
    });
    r.useEffect(() => {
        let e = eO.current;
        return (
            eR &&
                e.start(1e3, () => {
                    eC.current = Math.max(eC.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [eR]);
    let eW =
            ((a = eT.current),
            null == (c = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: c.width, height: c.height }),
        eY = X.intl.formatToPlainString(X.t.tuMUJ2, { emojiName: _.emojiName, soundName: eE });
    return (0, i.jsxs)("li", {
        ref: eo,
        className: s()(q.H, A),
        onMouseEnter: P,
        children: [
            (0, i.jsx)(u.m, {
                "aria-label": null != ea ? eE : void 0,
                __unsupportedReactNodeAsText: ea ?? eE,
                position: eM + 50 > eP ? "top" : "bottom",
                shouldShow: !eU,
                delay: 500,
                children: (0, i.jsxs)(g.s, {
                    ...ed,
                    buttonProps: { ...eL, id: ey, role: "button" },
                    "aria-label": es ? `${eY}, ${X.intl.string(X.t.y2b7CA)}` : eY,
                    className: s()(
                        q.aG,
                        {
                            [q.CS]: Q,
                            [q.he]: et ?? em,
                            [q.ju]: D,
                            [q.wT]: L,
                            [q.$9]: !L && !y,
                            [q.Au]: eD && !y,
                            [q.fx]: !L && y,
                            [q.in]: L && N,
                            [q.ox]: es,
                        },
                        f,
                    ),
                    onClick: (e) => {
                        eB?.(e);
                    },
                    onContextMenu: b && !eD && (!e_ || ef) ? eh : void 0,
                    children: [
                        (0, i.jsxs)("div", {
                            className: s()(q.KM, { [q.hn]: eb, [q.o6]: eF }),
                            "aria-hidden": !0,
                            ref: eT,
                            children: [
                                eb && eF
                                    ? (0, i.jsxs)("span", {
                                          className: q.kV,
                                          children: [
                                              (0, i.jsx)(T.A, { emojiId: ec, emojiName: eu, className: q.Zg }),
                                              (0, i.jsx)(ee, {}),
                                          ],
                                      })
                                    : eb
                                      ? (0, i.jsx)(T.A, { emojiId: ec, emojiName: eu, className: q.Zg })
                                      : eF
                                        ? (0, i.jsx)(ee, { inline: !0 })
                                        : null,
                                (0, i.jsx)(m.E, {
                                    variant: "body-xs/medium",
                                    color: L ? void 0 : "text-muted",
                                    className: s()(q.TW, { [q.hn]: eb }),
                                    children: eE,
                                }),
                            ],
                        }),
                        es && !eN && (0, i.jsx)("span", { className: q.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (F) {
                                case B.If.ADD:
                                    return (0, i.jsxs)("div", {
                                        className: q.ec,
                                        children: [
                                            (0, i.jsx)("div", { className: q.LQ }),
                                            (0, i.jsxs)("div", {
                                                className: q.O5,
                                                children: [
                                                    eV,
                                                    (0, i.jsxs)("div", {
                                                        className: q.c9,
                                                        children: [
                                                            (0, i.jsx)(p.PlusSmallIcon, {
                                                                size: "md",
                                                                color: "currentColor",
                                                                className: q.y_,
                                                            }),
                                                            (0, i.jsx)(m.E, {
                                                                variant: "body-xs/medium",
                                                                color: "text-strong",
                                                                children: X.intl.string(X.t.QqqXLY),
                                                            }),
                                                        ],
                                                    }),
                                                    ev && ej,
                                                ],
                                            }),
                                        ],
                                    });
                                case B.If.NONE:
                                    return null;
                                case B.If.PLAY:
                                case B.If.SOUNDMOJI:
                                default:
                                    return ek && !K && "overlay" === el
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", { className: q.LQ }),
                                                  eH(q.B3),
                                                  (0, i.jsx)("div", {
                                                      className: q.d7,
                                                      children: (0, i.jsxs)("div", {
                                                          className: q.O5,
                                                          children: [ev && eV, ev && ej],
                                                      }),
                                                  }),
                                              ],
                                          })
                                        : (0, i.jsxs)("div", {
                                              className: q.d7,
                                              children: [
                                                  (0, i.jsx)("div", { className: s()({ [q.LQ]: !D }) }),
                                                  (0, i.jsx)("div", {
                                                      className: q.O5,
                                                      children:
                                                          F === B.If.SOUNDMOJI
                                                              ? (0, i.jsx)(R.Ay, {
                                                                    sound: _,
                                                                    channel: E,
                                                                    setTooltipShowing: ew,
                                                                    renderSoundButton: en,
                                                                })
                                                              : (0, i.jsxs)(i.Fragment, {
                                                                    children: [ev && eV, eH(), ev && ej],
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
                !e_ &&
                (0, i.jsx)(u.m, {
                    text: X.intl.string(X.t.MDOXJR),
                    shouldShow: !eU,
                    children: (0, i.jsx)("div", {
                        className: q.ET,
                        children: !K && (0, i.jsxs)("div", { className: q.ld, children: [eV, ej] }),
                    }),
                }),
            !0 === ei && (0, i.jsx)(U, { sound: _, containerDimensions: eW, ref: er }),
        ],
    });
}
function en(e) {
    return (0, i.jsx)(et, { ...e });
}
let ei = et;
