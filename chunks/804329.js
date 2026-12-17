n.d(t, { A: () => eN });
var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    o = n(156150),
    s = n(855986),
    u = n(451988),
    c = n(192308),
    d = n(245604),
    f = n(834730),
    h = n(939249),
    A = n(140735),
    S = n(717421),
    T = n(847374),
    m = n(775602),
    g = n(51183),
    x = n(793574),
    E = n(688810),
    p = n(915089),
    R = n(410540),
    C = n(7584),
    y = n(208971),
    v = n(46653),
    j = n(562153),
    N = n(183555),
    P = n(679492),
    b = n(633861),
    I = n(265872),
    _ = n(403777),
    L = n(462887),
    M = n(298737),
    U = n(413599),
    w = n(403362),
    O = n(427262),
    V = n(448613),
    k = n(866665),
    $ = n(460905),
    D = n(110384),
    H = n(365199),
    Y = n(101555),
    F = n(570287),
    G = n(518477),
    B = n(146587),
    Q = n(47119);
let z = {
        [G.dS.AVATAR]: () => B.intl.string(B.t["fEUP/i"]),
        [G.dS.STATUS]: () => B.intl.string(B.t.TKdBC8),
        [G.dS.ACTIVITY]: () => B.intl.string(B.t.bSe71F),
    },
    K = {
        [G.dS.AVATAR]: () => B.intl.string(B.t.xvN0fV),
        [G.dS.STATUS]: () => B.intl.string(B.t["C/vzS7"]),
        [G.dS.ACTIVITY]: () => B.intl.string(B.t.ObfsSj),
    };
function q(e) {
    let {
            user: t,
            sourceType: n,
            isVisible: i,
            isExpandable: o,
            interactionSourceId: u,
            targetRef: c,
            onAction: d,
            renderMoreButtonPopout: f,
        } = e,
        h = r.useRef(null),
        A = (0, s.bG)([v.default], () => v.default.getId() === t.id),
        S = (0, F.A)(t.id),
        { onInteraction: T, onInteractionPopoutTargetRefChange: m } = (0, P.Pq)();
    return t.bot || A || !S
        ? null
        : (0, l.jsxs)(Y.Ay, {
              className: a()(Q.oO, {
                  [Q.RK]: i,
                  [Q.lu]: o,
                  [Q.U7]: n === G.dS.STATUS,
                  [Q.nL]: n === G.dS.AVATAR,
                  [Q.bt]: n === G.dS.ACTIVITY,
              }),
              children: [
                  (0, l.jsx)(k.m, {
                      asContainer: !0,
                      text: B.intl.string(B.t.nhaI4b),
                      shouldShow: i,
                      delay: 0,
                      ariaHidden: !0,
                      children: (0, l.jsx)(Y.$n, {
                          onClick: function () {
                              (m(c),
                                  n === G.dS.AVATAR
                                      ? d({ action: "PRESS_REACT_AVATAR" })
                                      : n === G.dS.STATUS
                                        ? d({ action: "PRESS_REACT_CUSTOM_STATUS" })
                                        : d({ action: "PRESS_REACT_ACTIVITY" }),
                                  T?.({ interactionType: G.AQ.REACT, interactionSource: n, interactionSourceId: u }));
                          },
                          className: Q.x6,
                          "aria-label": z[n](),
                          "aria-haspopup": "dialog",
                          children: (0, l.jsx)($.ReactionIcon, { size: "xs", className: Q.Kk }),
                      }),
                  }),
                  (0, l.jsx)(k.m, {
                      asContainer: !0,
                      text: B.intl.string(B.t.RmDYKK),
                      shouldShow: i,
                      delay: 0,
                      ariaHidden: !0,
                      children: (0, l.jsx)(Y.$n, {
                          onClick: function () {
                              (m(c),
                                  n === G.dS.AVATAR
                                      ? d({ action: "PRESS_REPLY_AVATAR" })
                                      : n === G.dS.STATUS
                                        ? d({ action: "PRESS_REPLY_CUSTOM_STATUS" })
                                        : d({ action: "PRESS_REPLY_ACTIVITY" }),
                                  T?.({ interactionType: G.AQ.REPLY, interactionSource: n, interactionSourceId: u }));
                          },
                          className: Q.x6,
                          "aria-label": K[n](),
                          "aria-haspopup": "dialog",
                          children: (0, l.jsx)(D.ArrowAngleLeftUpIcon, { size: "xs", className: Q.Kk }),
                      }),
                  }),
                  f?.((e) =>
                      (0, l.jsx)(k.m, {
                          asContainer: !0,
                          text: B.intl.string(B.t["UKOtz+"]),
                          shouldShow: i,
                          delay: 0,
                          ariaHidden: !0,
                          children: (0, l.jsx)(Y.$n, {
                              ref: h,
                              ...e,
                              onClick: function () {
                                  (m(h), e.onClick?.());
                              },
                              className: Q.x6,
                              "aria-label": B.intl.string(B.t["UKOtz+"]),
                              children: (0, l.jsx)(H.MoreHorizontalIcon, { size: "xs", className: Q.Kk }),
                          }),
                      }),
                  ),
              ],
          });
}
var W = n(939496),
    X = n(307731),
    J = n(818348),
    Z = n(650583),
    ee = n(954024);
function et(e) {
    let {
            user: t,
            guildId: n,
            entry: i,
            sourceType: a,
            sourceDetails: o,
            setPopoutRef: u,
            onAction: c,
            onClose: d,
        } = e,
        { resetInteraction: f, setInteractionToast: h } = (0, P.Pq)(),
        { theme: A } = (0, W.E)(),
        S = (0, s.bG)([U.A], () => U.A.theme),
        T = (0, L.M)(S) ? !(0, L.M)(A) : (0, L.M)(A),
        m = r.useRef(null);
    return (
        r.useEffect(() => {
            u?.(m?.current);
        }, [m, u]),
        r.useEffect(() => {
            function e(e) {
                e.key === Z.dh.ESCAPE && (e.stopPropagation(), f());
            }
            return (
                document.addEventListener("keydown", e),
                () => {
                    document.removeEventListener("keydown", e);
                }
            );
        }, [d, f]),
        (0, l.jsx)(M.A, {
            location: "user_profile_react",
            legacyHeaderClassName: T ? ee.X : void 0,
            guildId: n ?? void 0,
            closePopout: J.tE,
            onSelectEmoji: async (e) => {
                let { emoji: n, willClose: l } = e;
                (await (async function (e) {
                    if (null == e) return;
                    a === G.dS.AVATAR
                        ? c({ action: "SEND_REACT_AVATAR" })
                        : a === G.dS.STATUS
                          ? c({ action: "SEND_REACT_CUSTOM_STATUS" })
                          : c({ action: "SEND_REACT_ACTIVITY" });
                    let n = (function (e) {
                        let { emoji: t, username: n, sourceType: l, sourceDetails: r } = e,
                            i = `:${t.name}:`;
                        switch (l) {
                            case G.dS.ACTIVITY:
                                let a = B.intl.formatToPlainString(B.t.EUFEJt, { username: n }),
                                    o = `
> ${r}`;
                                return null != r
                                    ? `> -# *${a}*${o}
${i}`
                                    : `> -# *${a}*
${i}`;
                            case G.dS.AVATAR:
                                let s = B.intl.formatToPlainString(B.t.E6H15q, { username: n });
                                return `> -# *${s}*
${i}`;
                            case G.dS.STATUS:
                                let u = B.intl.formatToPlainString(B.t.XPQgL2, { username: n }),
                                    c = `
> ${r}`;
                                return null != r
                                    ? `> -# *${u}*${c}
${i}`
                                    : `> -# *${u}*
${i}`;
                            default:
                                (0, w.xb)(l);
                        }
                    })({ emoji: e, username: O.Ay.getName(t), sourceType: a, sourceDetails: o });
                    h(null);
                    try {
                        await (0, V.p)({
                            userId: t.id,
                            content: n,
                            location: "UserProfileReactPopout",
                            openChannel: !1,
                            whenReady: !1,
                            entry: i,
                        });
                    } catch (e) {}
                    h(G.AQ.REACT);
                })(n),
                    l && (f(), d?.()));
            },
            pickerIntention: X.EmojiIntention.PROFILE,
        })
    );
}
var en = n(478437),
    el = n(305866),
    er = n(355622),
    ei = n(408018),
    ea = n(152678),
    eo = n(95701),
    es = n(767523);
let eu = (0, eo.createChannelRecord)({ id: "1", type: en.r.DM });
function ec(e) {
    let {
            user: t,
            guildId: n,
            channelId: i,
            sourceType: o,
            sourceDetails: s,
            setPopoutRef: u,
            modalKey: c,
            onAction: d,
            onClose: f,
            entry: h,
        } = e,
        { resetInteraction: A, setInteractionToast: S } = (0, P.Pq)(),
        { primaryColor: T } = (0, W.E)(),
        [m, g] = r.useState(""),
        [x, E] = r.useState((0, ei.x7)(m)),
        p = r.useRef(!1),
        R = r.useRef(null),
        C = r.useCallback(
            (e) => {
                e.key === Z.dh.ESCAPE && (e.stopPropagation(), A());
            },
            [A],
        );
    r.useEffect(() => {
        u?.(R?.current);
    }, [R, u]);
    let y = { [es.h5]: o === G.dS.STATUS, [es.my]: o === G.dS.AVATAR, [es.Eb]: o === G.dS.ACTIVITY };
    return (0, l.jsx)(el.l, {
        ref: R,
        onKeyDown: C,
        children: (0, l.jsx)("div", {
            className: a()(es.kL, y, { [es.GE]: null != T }),
            children: (0, l.jsx)(ea.Ay, {
                parentModalKey: c,
                emojiPickerCloseOnModalOuterClick: !0,
                className: es.hF,
                innerClassName: es.rn,
                editorClassName: es.EN,
                type: er.oU.USER_PROFILE_REPLY,
                placeholder: B.intl.formatToPlainString(
                    (function (e) {
                        switch (e) {
                            case G.dS.ACTIVITY:
                                return B.t.Qn081O;
                            case G.dS.AVATAR:
                                return B.t.xGNPFK;
                            case G.dS.STATUS:
                                return B.t.g9BTCM;
                            default:
                                (0, w.xb)(e);
                        }
                    })(o),
                    { username: j.Ay.getName(n, i, t) },
                ),
                channel: eu,
                textValue: m,
                richValue: x,
                onChange: (e, t, n) => {
                    t !== m && (g(t), E(n));
                },
                focused: p.current,
                onFocus: () => {
                    p.current = !0;
                },
                onSubmit: async (e) => {
                    let { value: n } = e,
                        l = n.trim();
                    if (0 === l.length) return { shouldClear: !1, shouldRefocus: !1 };
                    try {
                        return (
                            await (async function (e) {
                                if (null == e) return;
                                o === G.dS.AVATAR
                                    ? d({ action: "SEND_REPLY_AVATAR" })
                                    : o === G.dS.STATUS
                                      ? d({ action: "SEND_REPLY_CUSTOM_STATUS" })
                                      : d({ action: "SEND_REPLY_ACTIVITY" });
                                let n = (function (e) {
                                    let { input: t, username: n, sourceType: l, sourceDetails: r } = e;
                                    switch (l) {
                                        case G.dS.ACTIVITY:
                                            let i = B.intl.formatToPlainString(B.t.WmvMCo, { username: n }),
                                                a = `
> ${r}`;
                                            return null != r
                                                ? `> -# *${i}*${a}
${t}`
                                                : `> -# *${i}*
${t}`;
                                        case G.dS.AVATAR:
                                            let o = B.intl.formatToPlainString(B.t.lpaBsB, { username: n });
                                            return `> -# *${o}*
${t}`;
                                        case G.dS.STATUS:
                                            let s = B.intl.formatToPlainString(B.t.lFXgFV, { username: n }),
                                                u = `
> ${r}`;
                                            return null != r
                                                ? `> -# *${s}*${u}
${t}`
                                                : `> -# *${s}*
${t}`;
                                        default:
                                            (0, w.xb)(l);
                                    }
                                })({ input: e, username: O.Ay.getName(t), sourceType: o, sourceDetails: s });
                                S(null);
                                try {
                                    await (0, V.p)({
                                        userId: t.id,
                                        content: n,
                                        location: "UserProfileReplyPopout",
                                        openChannel: !1,
                                        whenReady: !1,
                                        entry: h,
                                    });
                                } catch (e) {}
                                S(G.AQ.REPLY);
                            })(l),
                            A(),
                            f?.(),
                            { shouldClear: !0, shouldRefocus: !1 }
                        );
                    } catch {
                        return { shouldClear: !1, shouldRefocus: !1 };
                    }
                },
            }),
        }),
    });
}
var ed = n(996988);
function ef(e) {
    let { user: t, guildId: n, channelId: r, themeType: i, onClose: a, children: o, ...s } = e,
        {
            interactionType: u,
            interactionSource: c,
            resetInteraction: d,
            interactionSourceId: f,
            interactionPopoutTargetRef: h,
        } = (0, P.Pq)(),
        A = i === ed.d.MODAL_V2 ? (0, _.n1)(t.id, n) : void 0,
        S = c === s.sourceType && u === G.AQ.REACT,
        T = c === s.sourceType && u === G.AQ.REPLY,
        m = (S || T) && f === s.sourceId;
    return (0, l.jsx)(b.N.Provider, {
        value: null,
        children: (0, l.jsx)(I.Y, {
            targetElementRef: h ?? void 0,
            renderPopout: (e) => {
                let { setPopoutRef: o } = e;
                return (0, l.jsx)(S ? et : ec, {
                    user: t,
                    guildId: n,
                    channelId: r,
                    themeType: i,
                    onClose: a,
                    modalKey: A,
                    setPopoutRef: o,
                    ...s,
                });
            },
            onRequestClose: () => {
                (d(), a?.());
            },
            shouldShow: m,
            ...(function (e) {
                let { interactionType: t, interactionSource: n, themeType: l } = e;
                return t === G.AQ.REACT
                    ? { position: "left", align: "top", animationPosition: "right", spacing: 8 }
                    : l === ed.d.MODAL_V2 || n === G.dS.ACTIVITY
                      ? { position: "bottom", align: "center", animationPosition: "top", spacing: 6 }
                      : { position: "bottom", align: "left", animationPosition: "top", spacing: 6 };
            })({ interactionType: u, interactionSource: c, themeType: i }),
            children: o,
        }),
    });
}
var eh = n(22231),
    eA = n(241326),
    eS = n(253932),
    eT = n(969603);
function em(e) {
    let {
            className: t,
            ref: n,
            tooltipText: r,
            onClick: i,
            shouldDelayTooltip: o,
            disabled: u,
            "aria-label": c,
            "aria-haspopup": d,
            "aria-expanded": f,
            "aria-controls": h,
            icon: A,
            variant: S,
            onMouseDown: T,
            onMouseEnter: g,
            onKeyDown: x,
        } = e,
        E = (0, s.bG)([m.Ay], () => (!o || m.Ay.useReducedMotion || m.Ay.keyboardModeEnabled ? 0 : 300));
    return (0, l.jsx)(k.m, {
        asContainer: !0,
        text: r,
        delay: E,
        ariaHidden: !0,
        children: (0, l.jsx)(Y.$n, {
            ref: n,
            className: a()(eT.button, eT[S], t),
            disabled: u,
            "aria-label": c ?? r,
            "aria-haspopup": d,
            "aria-expanded": f,
            "aria-controls": h,
            onClick: i,
            onMouseDown: T,
            onMouseEnter: g,
            onKeyDown: x,
            children: (0, l.jsx)(A, { size: "xs", colorClass: eT.icon }),
        }),
    });
}
function eg(e) {
    let { className: t, children: n } = e;
    return (0, l.jsx)(Y.Ay, { className: a()(eT.bar, t), children: n });
}
var ex = n(777357);
function eE(e) {
    let { isVisible: t, isExpandable: i, onCloseProfile: o, editButtonRef: s } = e,
        { analyticsLocations: u } = (0, E.Ay)(),
        { trackUserProfileAction: d } = (0, N.NJ)(),
        f = r.useRef(null),
        { themeType: h } = (0, W.E)();
    return (0, l.jsxs)(eg, {
        className: a()(ex.oO, { [ex.RK]: t, [ex.lu]: i }),
        children: [
            (0, l.jsx)(em, {
                variant: "custom-status",
                ref: s,
                tooltipText: B.intl.string(B.t.bt75uw),
                shouldDelayTooltip: i,
                onClick: function () {
                    (d({ action: "PRESS_EDIT_CUSTOM_STATUS" }),
                        (function (e) {
                            let { analyticsLocations: t, stackingBehavior: r, returnRef: i } = e;
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(775417),
                                        n.e(547827),
                                        n.e(25300),
                                        n.e(437965),
                                        n.e(275363),
                                        n.e(875762),
                                        n.e(526807),
                                        n.e(826240),
                                        n.e(455924),
                                        n.e(250478),
                                        n.e(993610),
                                        n.e(356296),
                                        n.e(220287),
                                        n.e(428367),
                                        n.e(655552),
                                        n.e(772163),
                                        n.e(748370),
                                    ]).then(n.bind(n, 431273));
                                    return (n) => (0, l.jsx)(e, { ...n, sourceAnalyticsLocations: t, returnRef: i });
                                },
                                null != r ? { stackingBehavior: r } : void 0,
                            );
                        })({
                            analyticsLocations: u,
                            stackingBehavior: h === ed.d.MODAL_V2 ? "stack" : void 0,
                            returnRef: s,
                        }),
                        o?.());
                },
                "aria-label": B.intl.string(B.t.QdHxos),
                "aria-haspopup": "dialog",
                icon: eh.PencilIcon,
            }),
            (0, l.jsx)(em, {
                variant: "custom-status",
                ref: f,
                tooltipText: B.intl.string(B.t.VkKicb),
                shouldDelayTooltip: i,
                onClick: function () {
                    (d({ action: "PRESS_CLEAR_CUSTOM_STATUS" }),
                        eS.G2.updateSetting(void 0),
                        requestAnimationFrame(() => s.current?.focus()));
                },
                "aria-label": B.intl.string(B.t.wfYTHe),
                icon: eA.TrashIcon,
            }),
        ],
    });
}
var ep = n(502622);
function eR(e) {
    let { children: t, className: n } = e;
    return (0, l.jsx)("div", {
        className: a()(ep.nL, n),
        children: (0, l.jsx)("div", {
            className: ep.A7,
            children: (0, l.jsx)("span", { className: ep.vW, children: t }),
        }),
    });
}
function eC(e) {
    let { onCloseProfile: t, prompt: r, addButtonRef: i, ref: o } = e,
        s = (0, p.GV)(),
        { analyticsLocations: u } = (0, E.Ay)(),
        { trackUserProfileAction: S } = (0, N.NJ)(),
        { themeType: T } = (0, W.E)(),
        m = null != r ? r.label() : B.intl.string(B.t.evw0oz),
        g = (0, l.jsxs)("div", {
            className: ep.Qs,
            children: [
                (0, l.jsx)(d.CirclePlusIcon, { size: "xs", className: ep.Tw, colorClass: ep.qv }),
                (0, l.jsx)(f.E, { variant: "body-sm/normal", className: a()(ep.ch, null != r && ep.R9), children: m }),
            ],
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(eR, { children: g }),
            (0, l.jsx)("div", {
                className: a()(ep.kL, ep.LL),
                ref: o,
                children: (0, l.jsx)(h.D, {
                    innerRef: i,
                    className: ep.A7,
                    "aria-label": B.intl.string(B.t["zrpF/b"]),
                    "aria-describedby": s,
                    onClick: function () {
                        (S({ action: "PRESS_ADD_CUSTOM_STATUS" }),
                            t?.(),
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(775417),
                                        n.e(547827),
                                        n.e(25300),
                                        n.e(437965),
                                        n.e(275363),
                                        n.e(875762),
                                        n.e(526807),
                                        n.e(826240),
                                        n.e(455924),
                                        n.e(250478),
                                        n.e(993610),
                                        n.e(356296),
                                        n.e(220287),
                                        n.e(428367),
                                        n.e(655552),
                                        n.e(772163),
                                        n.e(748370),
                                    ]).then(n.bind(n, 431273));
                                    return (t) =>
                                        (0, l.jsx)(e, { ...t, sourceAnalyticsLocations: u, prompt: r, returnRef: i });
                                },
                                T === ed.d.MODAL_V2 ? { stackingBehavior: "stack" } : void 0,
                            ));
                    },
                    focusProps: { ringClassName: ep.hN },
                    children: (0, l.jsxs)("span", {
                        className: a()(ep.vW, ep.vk),
                        children: [
                            (0, l.jsx)(d.CirclePlusIcon, { size: "xs", className: ep.Tw, colorClass: ep.qv }),
                            (0, l.jsxs)(A.A, { id: s, children: [B.intl.string(B.t.EVV6uZ), ": ", m] }),
                            (0, l.jsx)(f.E, {
                                variant: "body-sm/normal",
                                className: a()(ep.ch, null != r && ep.R9),
                                "aria-hidden": "true",
                                children: m,
                            }),
                        ],
                    }),
                }),
            }),
        ],
    });
}
function ey(e) {
    let {
            emoji: t,
            text: n,
            statusLabel: i,
            themeType: c,
            animate: d,
            className: x,
            referenceClassName: E,
            renderToolbar: R,
            onShowToolbar: C,
            placeholderText: y,
            hasEntered: v = !0,
            ref: j,
        } = e,
        b = (0, P.NR)(),
        { trackUserProfileAction: I } = (0, N.NJ)(),
        _ = 1.25 * (null != t),
        L = 36 + _,
        M = 144 + _,
        U = r.useRef(null),
        w = r.useRef(null),
        O = r.useRef(null),
        V = (0, p.GV)(),
        k = r.useRef(L),
        $ = r.useRef(L),
        D = null != t && null == n,
        [H, Y] = r.useState(!1),
        [F, G] = r.useState(!0),
        [Q, z] = r.useState(!D && v),
        [K, q] = r.useState(!1),
        W = v && H,
        X = c === ed.d.MODAL_V2,
        J = r.useCallback((e) => (X ? e : Math.min(e, M)), [M, X]),
        Z = (0, s.bG)([m.Ay], () => m.Ay.useReducedMotion),
        [ee] = r.useState(() => new u.Ep());
    (r.useEffect(() => () => ee.stop(), [ee]),
        r.useEffect(() => {
            b?.onInteractionPopoutTargetRefChange(U);
        }, [b]));
    let [et, en] = (0, S.z)(() => ({ maxHeight: `${k.current}px`, config: { clamp: !0, duration: 150 } }));
    function el(e) {
        Q &&
            (q(e),
            e
                ? en({ maxHeight: `${J($.current)}px`, delay: 300 * !Z, config: { clamp: !0, duration: 150 * !Z } })
                : en({ maxHeight: `${Math.min(k.current, L)}px`, delay: 0 }),
            Z ? G(!e) : ee.start(e ? 300 : 150, () => G(!e)));
    }
    r.useLayoutEffect(() => {
        if ((Y(!0), null == w.current || null == O.current || !W)) return;
        let e = w.current.getBoundingClientRect().height,
            t = O.current.getBoundingClientRect().height,
            n = J(t);
        (z(n > e), (k.current = e), ($.current = t), en({ maxHeight: `${F ? Math.min(k.current, L) : n}px` }));
    }, [W, n, t, en, F, L, J]);
    let er =
            null != t
                ? (0, l.jsx)(g.A, { emoji: t, animate: d, hideTooltip: !1, tooltipDelay: 300, className: ep.H0 })
                : null,
        ei = null != n ? (0, l.jsx)(f.E, { variant: "body-sm/normal", className: ep.qS, children: n }) : null,
        ea =
            void 0 !== y && null == t
                ? (0, l.jsx)(f.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      "aria-label": `${B.intl.string(B.t.EVV6uZ)}: ${y}`,
                      className: a()(ep.qS, ep.R9),
                      children: y ?? "",
                  })
                : null,
        eo = null == ei || "" === n ? ea : ei,
        es = (0, l.jsxs)("div", { className: ep.Qs, children: [er, eo] }),
        eu = (0, l.jsxs)("div", { ref: w, className: a()(ep.Qs, ep.mj), children: [er, eo] }),
        ec = (0, l.jsxs)("div", { ref: O, className: a()(ep.Qs, ep.m2, ep.mj), children: [er, eo] }),
        ef = B.intl.string(K ? B.t.fFaN1b : B.t.xPkLPy),
        eh = Q
            ? (0, l.jsx)(A.A, {
                  showOnFocus: !0,
                  children: (0, l.jsx)(h.D, {
                      className: ep.uJ,
                      "aria-label": ef,
                      "aria-controls": V,
                      "aria-expanded": K,
                      onClick: () => el(!K),
                      focusProps: { ringClassName: ep.o5 },
                      children: (0, l.jsx)(T.ChevronSmallDownIcon, {
                          size: "xs",
                          color: "currentColor",
                          className: K ? ep.DE : void 0,
                      }),
                  }),
              })
            : null,
        eA = (0, l.jsx)("div", {
            ref: j,
            className: ep.A7,
            role: "group",
            "aria-label": i,
            children: (0, l.jsx)("span", {
                className: ep.vW,
                children: (0, l.jsxs)(o.animated.div, {
                    id: V,
                    style: et,
                    className: a()(ep.Qs, { [ep.m2]: !F && X, [ep.p$]: !F && !X }),
                    children: [er, eo],
                }),
            }),
        }),
        eS = (0, l.jsxs)(eR, { className: E, children: [es, eu, ec] });
    return null == C
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  eS,
                  (0, l.jsxs)("div", {
                      ref: U,
                      className: a()(ep.kL, x),
                      onMouseEnter: () => {
                          (I({ action: "HOVER_CUSTOM_STATUS" }), el(!0));
                      },
                      onMouseLeave: () => {
                          el(!1);
                      },
                      children: [eA, R?.(Q), eh],
                  }),
              ],
          })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  eS,
                  (0, l.jsxs)("div", {
                      ref: U,
                      className: a()(ep.kL, x),
                      onFocus: () => {
                          C(!0);
                      },
                      onBlur: (e) => {
                          U.current?.contains(e.relatedTarget) || C(!1);
                      },
                      onMouseEnter: () => {
                          (I({ action: "HOVER_CUSTOM_STATUS" }), C(!0), el(!0));
                      },
                      onMouseLeave: () => {
                          (C(!1), el(!1));
                      },
                      children: [eA, R?.(Q), eh],
                  }),
              ],
          });
}
function ev(e) {
    let { emoji: t, text: n, onCloseProfile: i, editButtonRef: o, className: s, ref: u, ...c } = e,
        [d, f] = r.useState(!1);
    return (0, l.jsx)(ey, {
        ...c,
        ref: u,
        emoji: t,
        text: n,
        className: a()(ep.LL, s),
        onShowToolbar: f,
        renderToolbar: (e) => (0, l.jsx)(eE, { isVisible: d, isExpandable: e, onCloseProfile: i, editButtonRef: o }),
    });
}
function ej(e) {
    let t,
        { emoji: n, text: i, user: o, guildId: s, channelId: u, themeType: c, className: d, ...f } = e,
        { trackUserProfileAction: h } = (0, N.NJ)(),
        { interactionType: A, interactionSource: S, resetInteraction: T } = (0, P.Pq)(),
        m = S === G.dS.STATUS && A === G.AQ.REACT,
        g = S === G.dS.STATUS && A === G.AQ.REPLY,
        x = m || g,
        E = r.useRef(null),
        p = r.useRef(n),
        R = r.useRef(i);
    r.useEffect(() => {
        S === G.dS.STATUS && ((p.current !== n || R.current !== i) && T(), (p.current = n), (R.current = i));
    }, [S, T, n, i]);
    let [y, v] = r.useState(!1),
        j = r.useCallback(
            (e) => {
                (e || !x) && v(e);
            },
            [x],
        );
    return (0, l.jsx)(ef, {
        user: o,
        guildId: s,
        channelId: u,
        themeType: c,
        sourceDetails:
            ((t = null == n ? null : null != n.id ? `\`:${n.name}:\`` : C.Ay.translateSurrogatesToInlineEmoji(n.name)),
            null == i ? t : null == t ? i : `${t} ${i}`),
        sourceType: G.dS.STATUS,
        onAction: h,
        onClose: () => v(!1),
        children: () =>
            (0, l.jsx)(ey, {
                ...f,
                ref: E,
                emoji: n,
                text: i,
                themeType: c,
                className: a()(d, { [ep.zf]: x }),
                onShowToolbar: j,
                renderToolbar: (e) =>
                    (0, l.jsx)(q, {
                        targetRef: E,
                        user: o,
                        sourceType: G.dS.STATUS,
                        isVisible: y && !x,
                        isExpandable: e,
                        onAction: h,
                    }),
            }),
    });
}
let eN = function (e) {
    let { ref: t, ...n } = e,
        {
            user: i,
            guildId: a,
            channelId: o,
            onCloseProfile: u,
            previewText: c,
            previewEmoji: d,
            placeholderText: f,
            prompt: h,
            disableToolbar: A = !1,
            ...S
        } = n,
        T = (0, R.A)(i.id),
        { analyticsLocations: m } = (0, E.Ay)(x.A.USER_PROFILE_CUSTOM_STATUS_BUBBLE),
        g = r.useRef(null),
        p = null != c || null != d,
        C = (0, y.G)(p ? c : T?.state),
        N = (0, s.bG)([v.default], () => v.default.getId() === i.id),
        P = N && !A,
        b = j.Ay.useName(a, o, i),
        I = N ? B.intl.string(B.t.SlKMnR) : B.intl.formatToPlainString(B.t["91lTRe"], { name: b }),
        _ = !N && !i.bot && !A;
    if (p) {
        let e = null != C && "" !== C ? C : null;
        return (0, l.jsx)(E.f5, {
            value: m,
            children: (0, l.jsx)(ey, { emoji: d ?? null, text: e, statusLabel: I, placeholderText: f, ref: t, ...S }),
        });
    }
    let L = T?.emoji ?? null,
        M = null != C && "" !== C ? C : null;
    return null != L || null != M || P
        ? null == L && null == M
            ? (0, l.jsx)(E.f5, {
                  value: m,
                  children: (0, l.jsx)(eC, { onCloseProfile: u, prompt: h, ref: t, addButtonRef: g }),
              })
            : _
              ? (0, l.jsx)(E.f5, {
                    value: m,
                    children: (0, l.jsx)(ej, {
                        user: i,
                        guildId: a,
                        channelId: o,
                        emoji: L,
                        text: M,
                        statusLabel: I,
                        ...S,
                    }),
                })
              : P
                ? (0, l.jsx)(E.f5, {
                      value: m,
                      children: (0, l.jsx)(ev, {
                          emoji: L,
                          text: M,
                          statusLabel: I,
                          onCloseProfile: u,
                          editButtonRef: g,
                          ref: t,
                          ...S,
                      }),
                  })
                : (0, l.jsx)(E.f5, {
                      value: m,
                      children: (0, l.jsx)(ey, { emoji: L, text: M, statusLabel: I, ref: t, ...S }),
                  })
        : null;
};
