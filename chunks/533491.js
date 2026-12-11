n.d(t, { PI: () => Z, dT: () => Q, Ay: () => ei });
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
function Z(e) {
    let { sound: t, previewSound: n, disabled: r = !1, tooltipPosition: a = "top", analyticsLocations: s } = e,
        l = (0, k._9)(t),
        d = (0, o.bG)([G.A], () => G.A.getGuildId()),
        c = (0, i.jsx)(E.WaveformIcon, { size: "md", color: "currentColor", className: q.Wo });
    return (0, i.jsx)(Q, {
        tooltipPosition: a,
        disabled: r,
        onClick: function (e) {
            (x.default.track(K.HAw.EXPRESSION_PICKER_SOUNDBOARD_SOUND_PREVIEWED, {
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
        text: X.intl.formatToPlainString(X.t["/8fYO5"], { emojiName: t.emojiName, soundName: l }),
        children: c,
    });
}
function J(e) {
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
                        : ((0, H.Ni)({ sound: t, location: { ...l, object: K.ZSU.SOUNDBOARD_SOUND } }),
                          (0, F.Rp)(t.soundId)));
            },
            [d, t, l],
        );
    return (0, i.jsx)(Q, {
        disabled: n,
        onClick: u,
        text: X.intl.formatToPlainString(d ? X.t.lQLsjc : X.t.Y5DOs4, { emojiName: t.emojiName, soundName: a }),
        children: d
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
            buttonOverlay: x = V.If.PLAY,
            showLockForDisabledSound: F = !0,
            inNitroLockedSection: B = !1,
            isAnimated: K = !0,
            isPlayingSoundOverride: Q,
            isSoundmoji: et,
            soundmojiVisualEffectRef: ei,
            tooltipOverride: er,
            isNew: ea = !1,
            lockStyle: es = "overlay",
            ref: el,
            ...eo
        } = e,
        { emojiId: ed, emojiName: ec } = _,
        eu = (0, k.LS)(_),
        e_ = (0, k._9)(_),
        eE = (0, o.bG)([v.default], () => v.default.getCurrentUser()),
        eA = (0, j.O)("SoundButton") && E?.guild_id != null && !(0, H.do)(eE, _),
        ef = (0, Y.v)(_, E?.guild_id),
        {
            playSoundboardSound: eh,
            previewSound: eI,
            isPlayingSound: ep,
        } = (0, W.A)(
            _,
            E?.id ?? null,
            (et ? w.HO.getSetting() : w.dG.getSetting()?.volume) ?? 100,
            !et && E?.isVocal() ? z.a.VOICE : z.a.DEFAULT,
        ),
        { createMultipleConfettiAt: em } = r.useContext(C.x),
        eg = r.useRef(null),
        eT =
            ((t = _.soundId),
            (n = eg.current),
            r.useMemo(() => {
                if (null == n || "1" !== t) return { x: 0, y: 0 };
                let e = n.getBoundingClientRect();
                return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
            }, [n, t])),
        eS = (0, o.bG)([S.Ay], () => S.Ay.useReducedMotion),
        eN = r.useRef(0.01),
        eC = r.useRef(new d.IX()),
        eO = "1" === _.soundId,
        eR = `sound-${_.soundId}`,
        ey = (0, l.rm)(eR),
        eL = null != ed || null != ec,
        eb = !(0, H.Ir)(eE, _, E) && !et,
        eD = y || (b && !eb),
        ev = O.LW.useStore().bottomPosition ?? 0,
        eP = eg.current?.getBoundingClientRect().bottom ?? 0,
        [eM, eU] = r.useState(!1),
        ew = r.useCallback(() => {
            eU(!0);
        }, []),
        eG = r.useCallback(() => {
            eU(!1);
        }, []),
        ex = eb && F,
        ek = "badge" === es && (ex || B);
    function eF(e) {
        (eO &&
            !eS &&
            ((eN.current = Math.min(eN.current + 0.01, 0.1)),
            Math.random() < eN.current && em(eT.x, eT.y, void 0, void 0, { sprite: $.dR })),
        null != M)
            ? M(e)
            : D || eh(G);
    }
    let eB = (0, i.jsx)("div", {
        onMouseEnter: ew,
        onMouseLeave: eG,
        children: Z({ sound: _, previewSound: eI, disabled: eb && !y, analyticsLocations: G }),
    });
    function eV(e) {
        return D || eb
            ? ex
                ? (0, i.jsx)(h.LockIcon, {
                      size: "xs",
                      color: "currentColor",
                      className: s()(q.C4, q.hz, e, { [q.hn]: eL }),
                  })
                : null
            : (0, i.jsx)(I.PlayIcon, { size: "xs", color: "currentColor", className: s()(q.C4, e) });
    }
    let eH = (0, i.jsx)("div", {
        onMouseEnter: ew,
        onMouseLeave: eG,
        children: (0, i.jsx)(J, { sound: _, disabled: !L && !y }),
    });
    r.useEffect(() => {
        let e = eC.current;
        return (
            eO &&
                e.start(1e3, () => {
                    eN.current = Math.max(eN.current - 0.01, 0.01);
                }),
            () => e.stop()
        );
    }, [eO]);
    let ej =
            ((a = eg.current),
            null == (c = a?.parentElement?.getBoundingClientRect())
                ? { width: 0, height: 0 }
                : { width: c.width, height: c.height }),
        eW = X.intl.formatToPlainString(X.t.tuMUJ2, { emojiName: _.emojiName, soundName: e_ });
    return (0, i.jsxs)("li", {
        ref: el,
        className: s()(q.H, A),
        onMouseEnter: P,
        children: [
            (0, i.jsx)(u.m, {
                "aria-label": null != er ? e_ : void 0,
                __unsupportedReactNodeAsText: er ?? e_,
                position: eP + 50 > ev ? "top" : "bottom",
                shouldShow: !eM,
                delay: 500,
                children: (0, i.jsxs)(g.s, {
                    ...eo,
                    buttonProps: { ...ey, id: eR, role: "button" },
                    "aria-label": ea ? `${eW}, ${X.intl.string(X.t.y2b7CA)}` : eW,
                    className: s()(
                        q.aG,
                        {
                            [q.CS]: K,
                            [q.he]: Q ?? ep,
                            [q.ju]: D,
                            [q.wT]: L,
                            [q.$9]: !L && !y,
                            [q.Au]: eb && !y,
                            [q.fx]: !L && y,
                            [q.in]: L && N,
                            [q.ox]: ea,
                        },
                        f,
                    ),
                    onClick: (e) => {
                        eF?.(e);
                    },
                    onContextMenu: b && !eb && (!eu || eA) ? ef : void 0,
                    children: [
                        (0, i.jsxs)("div", {
                            className: s()(q.KM, { [q.hn]: eL, [q.o6]: ek }),
                            "aria-hidden": !0,
                            ref: eg,
                            children: [
                                eL && ek
                                    ? (0, i.jsxs)("span", {
                                          className: q.kV,
                                          children: [
                                              (0, i.jsx)(T.A, { emojiId: ed, emojiName: ec, className: q.Zg }),
                                              (0, i.jsx)(ee, {}),
                                          ],
                                      })
                                    : eL
                                      ? (0, i.jsx)(T.A, { emojiId: ed, emojiName: ec, className: q.Zg })
                                      : ek
                                        ? (0, i.jsx)(ee, { inline: !0 })
                                        : null,
                                (0, i.jsx)(m.E, {
                                    variant: "body-xs/medium",
                                    color: L ? void 0 : "text-muted",
                                    className: s()(q.TW, { [q.hn]: eL }),
                                    children: e_,
                                }),
                            ],
                        }),
                        ea && !eS && (0, i.jsx)("span", { className: q.wO, "aria-hidden": !0 }),
                        (function () {
                            switch (x) {
                                case V.If.ADD:
                                    return (0, i.jsxs)("div", {
                                        className: q.ec,
                                        children: [
                                            (0, i.jsx)("div", { className: q.LQ }),
                                            (0, i.jsxs)("div", {
                                                className: q.O5,
                                                children: [
                                                    eB,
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
                                                    eD && eH,
                                                ],
                                            }),
                                        ],
                                    });
                                case V.If.NONE:
                                    return null;
                                case V.If.PLAY:
                                case V.If.SOUNDMOJI:
                                default:
                                    return ex && !B && "overlay" === es
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("div", { className: q.LQ }),
                                                  eV(q.B3),
                                                  (0, i.jsx)("div", {
                                                      className: q.d7,
                                                      children: (0, i.jsxs)("div", {
                                                          className: q.O5,
                                                          children: [eD && eB, eD && eH],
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
                                                          x === V.If.SOUNDMOJI
                                                              ? (0, i.jsx)(R.Ay, {
                                                                    sound: _,
                                                                    channel: E,
                                                                    setTooltipShowing: eU,
                                                                    renderSoundButton: en,
                                                                })
                                                              : (0, i.jsxs)(i.Fragment, {
                                                                    children: [eD && eB, eV(), eD && eH],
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
                !eu &&
                (0, i.jsx)(u.m, {
                    text: X.intl.string(X.t.MDOXJR),
                    shouldShow: !eM,
                    children: (0, i.jsx)("div", {
                        className: q.ET,
                        children: !B && (0, i.jsxs)("div", { className: q.ld, children: [eB, eH] }),
                    }),
                }),
            !0 === et && (0, i.jsx)(U, { sound: _, containerDimensions: ej, ref: ei }),
        ],
    });
}
function en(e) {
    return (0, i.jsx)(et, { ...e });
}
let ei = et;
