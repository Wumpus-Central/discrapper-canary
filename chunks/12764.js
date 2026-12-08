(n.d(t, { A: () => ed }), n(321073));
var l = n(477900),
    i = n(582128),
    r = n(607399),
    s = n(855986),
    a = n(155718),
    o = n(775602),
    u = n(861382),
    c = n(167074),
    d = n(86379),
    h = n(503698),
    m = n.n(h),
    f = n(697744),
    p = n(939249),
    g = n(991898),
    x = n(211401),
    S = n(989837),
    y = n(500049),
    E = n(598071),
    C = n(60809),
    A = n(792996),
    I = n(215837);
let b = function (e) {
        let { type: t, channelId: n, ref: r } = e,
            a = (0, s.bG)(
                [S.A],
                () => S.A.shouldShowPopup() && S.A.activeViewType() === t && S.A.activeChannelId() === n,
            ),
            { Component: o, events: u, play: c } = (0, f.c)(),
            d = i.useContext(E.Ay);
        i.useEffect(() => {
            function e() {
                u.onMouseEnter();
            }
            return (
                d.on("command-sentinel-typed", e),
                () => {
                    d.off("command-sentinel-typed", e);
                }
            );
        }, [d, u]);
        let h = i.useCallback(() => {
                (a ? x.k(y.Se.DISMISSED) : (x.R(y.s4.TEXT, t, void 0, n), g.LK()), c());
            }, [a, t, n, c]),
            b = (0, l.jsx)(o, { size: "refresh_sm", color: "currentColor" });
        return (0, l.jsx)("div", {
            className: m()(I.UD, C.KG),
            ref: r,
            children: (0, l.jsx)(p.D, {
                tabIndex: 0,
                className: m()(I.x6, { [I.rK]: a }),
                onClick: h,
                "aria-label": A.intl.string(A.t.erHFxI),
                "aria-expanded": a,
                "aria-haspopup": "dialog",
                focusProps: { offset: { top: 4, bottom: 4, left: -4, right: -4 } },
                ...u,
                children: b,
            }),
        });
    },
    N = i.memo(function (e) {
        let { type: t, channelId: n } = e;
        return (0, l.jsx)(b, { type: t, channelId: n });
    });
var v = n(931664),
    T = n(951260),
    k = n(87207),
    j = n(188567),
    _ = n(709372),
    R = n(841817),
    w = n(652215),
    O = n(522602),
    P = n(287809),
    L = n(448645),
    M = n(462180),
    D = n(375499),
    U = n(554146),
    V = n(43105),
    F = n(263775),
    W = n(151271),
    G = n(490035),
    B = n(49999),
    K = n(698279),
    H = n(997758),
    z = n(298079);
function q(e) {
    let { targetElementRef: t, type: n, channelId: r } = e,
        a = (0, s.bG)([o.Ay], () => o.Ay.useReducedMotion),
        u = (0, G.H)("DefaultEmojisPopover"),
        c = (0, W.RQ)((e) => null != e.activeView),
        [d, h] = (0, F.kn)(u && !c ? [U.M.DEFAULT_EMOJIS_POPOVER] : []),
        m = d === U.M.DEFAULT_EMOJIS_POPOVER,
        f = i.useCallback(() => {
            (h(B.i.TAKE_ACTION), (0, W.bf)(K.kx.EMOJI, n, r, { showEmojiPacks: !0 }));
        }, [h, n, r]),
        p = i.useCallback(() => {
            h(B.i.USER_DISMISS);
        }, [h]);
    return m
        ? (0, l.jsx)(V.A, {
              targetElementRef: t,
              graphic: {
                  type: "image",
                  src: a
                      ? z.A
                      : "https://cdn.discordapp.com/assets/content/31005fc3700808e96f5863cc2e9396930e592fdffcd85e1ec942d10c8b3fc2c9.webp",
                  aspectRatio: "6/4",
              },
              badge: { type: "beta", variant: "expressive" },
              position: "top",
              alignmentStrategy: "trigger-center",
              caretConfig: { align: "end" },
              title: A.intl.string(H.default["6mcVBm"]),
              body: A.intl.string(H.default.RhpNnh),
              gradientColor: "nitro-pink",
              onRequestClose: p,
              actions: [{ text: A.intl.string(H.default.HtUpwy), onClick: f }],
          })
        : null;
}
var Q = n(355622),
    $ = n(495088);
let Z = i.memo(function (e) {
    let { disabled: t, type: n, channelId: r, ref: s } = e,
        [a, o, u, c] = (0, W.RQ)((e) => [e.activeView, e.activeViewType, e.pickerId, e.activeChannelId], M.x),
        d = n === Q.oU.NORMAL,
        h = i.useRef(null),
        f = i.useCallback(() => {
            (0, W.r$)(K.kx.EMOJI, n, r);
        }, [n, r]);
    return t
        ? null
        : (0, l.jsxs)("div", {
              className: m()(K.VQ, $.UD),
              ref: s,
              children: [
                  (0, l.jsx)(D.A, {
                      ref: h,
                      className: $.Z8,
                      onClick: f,
                      active: a === K.kx.EMOJI && o === n && c === r,
                      "aria-controls": u,
                      tabIndex: 0,
                      focusProps: { offset: { top: 4, bottom: 4, left: -4, right: -4 } },
                      canShowNUXPremiumTooltip: d,
                  }),
                  d && (0, l.jsx)(q, { targetElementRef: h, type: n, channelId: r }),
              ],
          });
});
var X = n(530134),
    Y = n(3203),
    J = n(866665),
    ee = n(617617),
    et = n(234320),
    en = n(243185);
let el = i.memo(function (e) {
    let { disabled: t, type: n, channel: r, ref: a } = e,
        [o, u] = i.useState(!1),
        c = (0, s.bG)(
            [ee.A],
            () => o && Object.values(ee.A.frecencyWithoutFetchingLatest.favoriteGifs?.gifs ?? {}).length <= 2,
        ),
        [d, h, f, p] = (0, W.RQ)((e) => [e.activeView, e.activeViewType, e.pickerId, e.activeChannelId], M.x),
        g = i.useRef(0),
        x = i.useCallback(() => {
            (u(!0),
                clearTimeout(g.current),
                (g.current = setTimeout(() => {
                    (u(!1), (g.current = 0));
                }, 2e3)));
        }, []);
    (0, et.Vo)({ event: w.jej.FAVORITE_GIF, handler: x });
    let S = i.useCallback(() => {
            (0, W.r$)(K.kx.GIF, n, r.id);
        }, [n, r.id]),
        { Component: y, events: E, play: C } = (0, Y.V)();
    if (t) return null;
    let I = d === K.kx.GIF && h === n && p === r.id;
    return (0, l.jsx)(J.m, {
        text: A.intl.string(c ? A.t.mE2e8A : A.t.nffuyb),
        shouldShow: c,
        forceOpen: c,
        children: (0, l.jsx)("div", {
            ref: a,
            className: m()(K.VQ, $.UD),
            children: (0, l.jsx)(en.A, {
                className: $.x6,
                onMouseEnter: E.onMouseEnter,
                onMouseLeave: E.onMouseLeave,
                onClick: () => {
                    (S(), C());
                },
                isActive: I,
                pulse: o,
                "aria-label": A.intl.string(A.t.PtVpk2),
                "aria-expanded": I,
                "aria-haspopup": "dialog",
                "aria-controls": f,
                children: (0, l.jsx)(y, { size: "refresh_sm", color: "currentColor" }),
            }),
        }),
    });
});
var ei = n(605433),
    er = n(559647),
    es = n(757261);
let ea = i.memo(function (e) {
    let { onClick: t, disabled: n = !1 } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", { className: es.me }),
            (0, l.jsx)("div", {
                className: es.kL,
                children: (0, l.jsx)("div", {
                    className: es.UD,
                    children: (0, l.jsx)(en.A, {
                        className: es.x6,
                        childClassName: m()(es.Z4, { [es.r9]: n, [es.xb]: !n }),
                        onClick: t,
                        disabled: n,
                        isActive: !1,
                        noHover: n,
                        "aria-label": A.intl.string(A.t.oeb1vg),
                        children: (0, l.jsx)(er.SendMessageIcon, {
                            size: "xs",
                            color: "currentColor",
                            className: es.AO,
                        }),
                    }),
                }),
            }),
        ],
    });
});
var eo = n(744682);
let eu = { click: { name: "click", start: 0, duration: 66 }, hover: { name: "hover", start: 90, duration: 40 } },
    ec = i.memo(function (e) {
        let t,
            r,
            s,
            a,
            o,
            { disabled: u, type: c, channel: d, ref: h } = e,
            [f, p, g, x] = (0, W.RQ)((e) => [e.activeView, e.pickerId, e.activeChannelId, e.activeViewType], M.x),
            S = f === K.kx.STICKER && x === c && g === d.id,
            y = i.useCallback(() => {
                (0, W.r$)(K.kx.STICKER, c, d.id);
            }, [c, d.id]),
            {
                Component: E,
                events: C,
                play: I,
            } = ((t = i.useRef(null)),
            (r = i.useCallback(() => {
                null != t.current && t.current.play("click");
            }, [])),
            (s = i.useCallback(() => {
                null != t.current && t.current.play("hover");
            }, [])),
            (a = i.useCallback(() => {
                null != t.current && t.current.stopIfPlaying("hover");
            }, [])),
            (o = i.useCallback(
                (e) =>
                    (0, l.jsx)(eo.P, { ...e, src: () => n.e(2890).then(n.t.bind(n, 279825, 19)), ref: t, markers: eu }),
                [],
            )),
            {
                events: { onMouseEnter: s, onMouseLeave: a },
                play: r,
                getDuration: i.useCallback(() => t.current?.getDuration(), []),
                getCurrentFrame: i.useCallback(() => t.current?.getCurrentFrame() ?? null, []),
                Component: o,
            });
        return u
            ? null
            : (0, l.jsx)("div", {
                  className: m()(K.VQ, $.UD),
                  ref: h,
                  children: (0, l.jsx)(en.A, {
                      className: m()($.x6, $.KE),
                      ...C,
                      onClick: () => {
                          (y(), I());
                      },
                      isActive: S,
                      "aria-label": A.intl.string(A.t.rZpidU),
                      "aria-expanded": S,
                      "aria-haspopup": "dialog",
                      "aria-controls": p,
                      sparkle: !1,
                      children: (0, l.jsx)(E, { size: "refresh_sm", color: "currentColor" }),
                  }),
              });
    }),
    ed = i.memo(function (e) {
        var t, n, h, m;
        let f,
            {
                type: p,
                disabled: g,
                channel: x,
                handleSubmit: S,
                isEmpty: y,
                showAllButtons: E,
                expressionButtonsHidden: C,
            } = e,
            A = (0, T.n)("ChannelTextAreaButtons"),
            I = (0, s.cf)([o.Ay], () => ({
                isSubmitButtonEnabled: o.Ay.isSubmitButtonEnabled,
                isAppsButtonEnabled: o.Ay.isAppsButtonEnabled,
                isEmojiButtonEnabled: o.Ay.isEmojiButtonEnabled,
                isGifButtonEnabled: o.Ay.isGifButtonEnabled,
                isStickerButtonEnabled: o.Ay.isStickerButtonEnabled,
            })),
            b = I.isSubmitButtonEnabled,
            M = !A || I.isAppsButtonEnabled,
            D = !A || I.isEmojiButtonEnabled,
            U = !A || I.isGifButtonEnabled,
            V = !A || I.isStickerButtonEnabled,
            F =
                ((n = x.id),
                (h = p),
                (m = y),
                (0, s.bG)([v.A, O.A], () => {
                    let e = v.A.getStickerPreview(n, h.drafts.type),
                        t = null != e && e.length > 0;
                    return 0 === O.A.getUploads(n, h.drafts.type).length && m && !t;
                })),
            { activeCommand: W, activeCommandOption: G } = (0, s.cf)([u.A], () => ({
                activeCommand: u.A.getActiveCommand(x.id),
                activeCommandOption: u.A.getActiveOption(x.id),
            })),
            B = (0, d.dw)(),
            K = [],
            H = !x.isDM() || void 0 === x.recipients || x.recipients.length > 1,
            z = (0, s.bG)([P.default], () => (H ? null : P.default.getUser(x.recipients[0]))),
            q = (function (e) {
                let { channel: t, chatInputType: n } = e,
                    l = n.commands?.enabled ?? !1,
                    i = (0, c.f)(t),
                    { activeCommand: r } = (0, s.cf)([u.A], () => ({
                        activeCommand: l ? u.A.getActiveCommand(t.id) : null,
                    }));
                return l && i && null == r;
            })({ channel: x, chatInputType: p }),
            Q = p.submit?.button != null && (p.submit?.ignorePreference || b),
            Y = (0, k.A)(x, p);
        ((t = x.id),
            (f = (0, _.wX)()),
            i.useEffect(() => {
                if (Y && !f)
                    return (
                        j._.subscribe(w.jej.RECORD_VOICE_MESSAGE, e),
                        () => {
                            j._.unsubscribe(w.jej.RECORD_VOICE_MESSAGE, e);
                        }
                    );
                function e() {
                    (0, R.K3)(t);
                }
            }, [t, Y, f]));
        let J = null == W || (null != G && G.type !== a.n4.ATTACHMENT);
        return (!r.Fr &&
            (p.gifts?.button != null &&
                null == W &&
                !B &&
                (null == z || L.Ay.isPremiumEligible(z)) &&
                K.push((0, l.jsx)(ei.A, { disabled: g, channel: x }, "gift")),
            p.gifs?.button != null &&
                null == W &&
                E &&
                U &&
                !C &&
                K.push((0, l.jsx)(el, { disabled: g, type: p, channel: x }, "gif")),
            p.stickers?.button != null &&
                null == W &&
                E &&
                V &&
                !C &&
                K.push((0, l.jsx)(ec, { disabled: g, type: p, channel: x }, "sticker"))),
        p.emojis?.button != null &&
            !C &&
            J &&
            (E || C
                ? D && K.push((0, l.jsx)(Z, { disabled: g, type: p, channelId: x.id }, "emoji"))
                : K.push((0, l.jsx)(X.A, { disabled: g, type: p, channel: x }, "expression"))),
        q && M && K.push((0, l.jsx)(N, { channelId: x.id, type: p }, "appLauncher")),
        Q && K.push((0, l.jsx)(ea, { onClick: S, disabled: g || F }, "submit")),
        0 === K.length)
            ? null
            : (0, l.jsx)("div", { className: $.Uo, children: K });
    });
