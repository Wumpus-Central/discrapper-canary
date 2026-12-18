(n.d(t, { A: () => et }), n(321073));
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
    f = n.n(h),
    m = n(697744),
    p = n(939249),
    g = n(991898),
    x = n(211401),
    S = n(989837),
    E = n(500049),
    y = n(598071),
    A = n(60809),
    C = n(146587),
    I = n(215837);
let b = function (e) {
        let { type: t, channelId: n, ref: r } = e,
            a = (0, s.bG)(
                [S.A],
                () => S.A.shouldShowPopup() && S.A.activeViewType() === t && S.A.activeChannelId() === n,
            ),
            { Component: o, events: u, play: c } = (0, m.c)(),
            d = i.useContext(y.Ay);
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
                (a ? x.k(E.Se.DISMISSED) : (x.R(E.s4.TEXT, t, void 0, n), g.LK()), c());
            }, [a, t, n, c]),
            b = (0, l.jsx)(o, { size: "refresh_sm", color: "currentColor" });
        return (0, l.jsx)("div", {
            className: f()(I.UD, A.KG),
            ref: r,
            children: (0, l.jsx)(p.D, {
                tabIndex: 0,
                className: f()(I.x6, { [I.rK]: a }),
                onClick: h,
                "aria-label": C.intl.string(C.t.erHFxI),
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
    _ = n(203982),
    j = n(709372),
    R = n(841817),
    O = n(652215),
    P = n(522602),
    w = n(287809),
    L = n(927578),
    D = n(180039),
    M = n(530134),
    U = n(462180),
    V = n(3203),
    F = n(866665),
    W = n(151271),
    B = n(617617),
    G = n(234320),
    K = n(243185),
    H = n(698279),
    z = n(495088);
let q = i.memo(function (e) {
    let { disabled: t, type: n, channel: r, ref: a } = e,
        [o, u] = i.useState(!1),
        c = (0, s.bG)(
            [B.A],
            () => o && Object.values(B.A.frecencyWithoutFetchingLatest.favoriteGifs?.gifs ?? {}).length <= 2,
        ),
        [d, h, m, p] = (0, W.RQ)((e) => [e.activeView, e.activeViewType, e.pickerId, e.activeChannelId], U.x),
        g = i.useRef(0),
        x = i.useCallback(() => {
            (u(!0),
                clearTimeout(g.current),
                (g.current = setTimeout(() => {
                    (u(!1), (g.current = 0));
                }, 2e3)));
        }, []);
    (0, G.Vo)({ event: O.jej.FAVORITE_GIF, handler: x });
    let S = i.useCallback(() => {
            (0, W.r$)(H.kx.GIF, n, r.id);
        }, [n, r.id]),
        { Component: E, events: y, play: A } = (0, V.V)();
    if (t) return null;
    let I = d === H.kx.GIF && h === n && p === r.id;
    return (0, l.jsx)(F.m, {
        text: C.intl.string(c ? C.t.mE2e8A : C.t.nffuyb),
        shouldShow: c,
        forceOpen: c,
        children: (0, l.jsx)("div", {
            ref: a,
            className: f()(H.VQ, z.UD),
            children: (0, l.jsx)(K.A, {
                className: z.x6,
                onMouseEnter: y.onMouseEnter,
                onMouseLeave: y.onMouseLeave,
                onClick: () => {
                    (S(), A());
                },
                isActive: I,
                pulse: o,
                "aria-label": C.intl.string(C.t.PtVpk2),
                "aria-expanded": I,
                "aria-haspopup": "dialog",
                "aria-controls": m,
                children: (0, l.jsx)(E, { size: "refresh_sm", color: "currentColor" }),
            }),
        }),
    });
});
var Q = n(605433),
    $ = n(559647),
    Z = n(757261);
let X = i.memo(function (e) {
    let { onClick: t, disabled: n = !1 } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", { className: Z.me }),
            (0, l.jsx)("div", {
                className: Z.kL,
                children: (0, l.jsx)("div", {
                    className: Z.UD,
                    children: (0, l.jsx)(K.A, {
                        className: Z.x6,
                        childClassName: f()(Z.Z4, { [Z.r9]: n, [Z.xb]: !n }),
                        onClick: t,
                        disabled: n,
                        isActive: !1,
                        noHover: n,
                        "aria-label": C.intl.string(C.t.oeb1vg),
                        children: (0, l.jsx)($.SendMessageIcon, { size: "xs", color: "currentColor", className: Z.AO }),
                    }),
                }),
            }),
        ],
    });
});
var Y = n(744682);
let J = { click: { name: "click", start: 0, duration: 66 }, hover: { name: "hover", start: 90, duration: 40 } },
    ee = i.memo(function (e) {
        let t,
            r,
            s,
            a,
            o,
            { disabled: u, type: c, channel: d, ref: h } = e,
            [m, p, g, x] = (0, W.RQ)((e) => [e.activeView, e.pickerId, e.activeChannelId, e.activeViewType], U.x),
            S = m === H.kx.STICKER && x === c && g === d.id,
            E = i.useCallback(() => {
                (0, W.r$)(H.kx.STICKER, c, d.id);
            }, [c, d.id]),
            {
                Component: y,
                events: A,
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
                    (0, l.jsx)(Y.P, { ...e, src: () => n.e(2890).then(n.t.bind(n, 279825, 19)), ref: t, markers: J }),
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
                  className: f()(H.VQ, z.UD),
                  ref: h,
                  children: (0, l.jsx)(K.A, {
                      className: f()(z.x6, z.KE),
                      ...A,
                      onClick: () => {
                          (E(), I());
                      },
                      isActive: S,
                      "aria-label": C.intl.string(C.t.rZpidU),
                      "aria-expanded": S,
                      "aria-haspopup": "dialog",
                      "aria-controls": p,
                      sparkle: !1,
                      children: (0, l.jsx)(y, { size: "refresh_sm", color: "currentColor" }),
                  }),
              });
    }),
    et = i.memo(function (e) {
        var t, n, h, f;
        let m,
            {
                type: p,
                disabled: g,
                channel: x,
                handleSubmit: S,
                isEmpty: E,
                showAllButtons: y,
                expressionButtonsHidden: A,
            } = e,
            C = (0, T.n)("ChannelTextAreaButtons"),
            I = (0, s.cf)([o.Ay], () => ({
                isSubmitButtonEnabled: o.Ay.isSubmitButtonEnabled,
                isAppsButtonEnabled: o.Ay.isAppsButtonEnabled,
                isEmojiButtonEnabled: o.Ay.isEmojiButtonEnabled,
                isGifButtonEnabled: o.Ay.isGifButtonEnabled,
                isStickerButtonEnabled: o.Ay.isStickerButtonEnabled,
            })),
            b = I.isSubmitButtonEnabled,
            U = !C || I.isAppsButtonEnabled,
            V = !C || I.isEmojiButtonEnabled,
            F = !C || I.isGifButtonEnabled,
            W = !C || I.isStickerButtonEnabled,
            B =
                ((n = x.id),
                (h = p),
                (f = E),
                (0, s.bG)([v.A, P.A], () => {
                    let e = v.A.getStickerPreview(n, h.drafts.type),
                        t = null != e && e.length > 0;
                    return 0 === P.A.getUploads(n, h.drafts.type).length && f && !t;
                })),
            { activeCommand: G, activeCommandOption: K } = (0, s.cf)([u.A], () => ({
                activeCommand: u.A.getActiveCommand(x.id),
                activeCommandOption: u.A.getActiveOption(x.id),
            })),
            H = (0, d.dw)(),
            $ = [],
            Z = !x.isDM() || void 0 === x.recipients || x.recipients.length > 1,
            Y = (0, s.bG)([w.default], () => (Z ? null : w.default.getUser(x.recipients[0]))),
            J = (function (e) {
                let { channel: t, chatInputType: n } = e,
                    l = n.commands?.enabled ?? !1,
                    i = (0, c.f)(t),
                    { activeCommand: r } = (0, s.cf)([u.A], () => ({
                        activeCommand: l ? u.A.getActiveCommand(t.id) : null,
                    }));
                return l && i && null == r;
            })({ channel: x, chatInputType: p }),
            et = p.submit?.button != null && (p.submit?.ignorePreference || b),
            en = (0, k.A)(x, p);
        ((t = x.id),
            (m = (0, j.wX)()),
            i.useEffect(() => {
                if (en && !m)
                    return (
                        _._.subscribe(O.jej.RECORD_VOICE_MESSAGE, e),
                        () => {
                            _._.unsubscribe(O.jej.RECORD_VOICE_MESSAGE, e);
                        }
                    );
                function e() {
                    (0, R.K3)(t);
                }
            }, [t, en, m]));
        let el = null == G || (null != K && K.type !== a.n4.ATTACHMENT);
        return (!r.Fr &&
            (p.gifts?.button != null &&
                null == G &&
                !H &&
                (null == Y || L.Ay.isPremiumEligible(Y)) &&
                $.push((0, l.jsx)(Q.A, { disabled: g, channel: x }, "gift")),
            p.gifs?.button != null &&
                null == G &&
                y &&
                F &&
                !A &&
                $.push((0, l.jsx)(q, { disabled: g, type: p, channel: x }, "gif")),
            p.stickers?.button != null &&
                null == G &&
                y &&
                W &&
                !A &&
                $.push((0, l.jsx)(ee, { disabled: g, type: p, channel: x }, "sticker"))),
        p.emojis?.button != null &&
            !A &&
            el &&
            (y || A
                ? V && $.push((0, l.jsx)(D.A, { disabled: g, type: p, channelId: x.id }, "emoji"))
                : $.push((0, l.jsx)(M.A, { disabled: g, type: p, channel: x }, "expression"))),
        J && U && $.push((0, l.jsx)(N, { channelId: x.id, type: p }, "appLauncher")),
        et && $.push((0, l.jsx)(X, { onClick: S, disabled: g || B }, "submit")),
        0 === $.length)
            ? null
            : (0, l.jsx)("div", { className: z.Uo, children: $ });
    });
