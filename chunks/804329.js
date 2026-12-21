t.d(n, { A: () => eb });
var l = t(477900),
    a = t(582128),
    r = t(503698),
    i = t.n(r),
    s = t(534798),
    o = t(855986),
    u = t(451988),
    c = t(192308),
    d = t(245604),
    S = t(834730),
    f = t(939249),
    A = t(140735),
    T = t(717421),
    h = t(847374),
    m = t(775602),
    x = t(51183),
    p = t(793574),
    R = t(688810),
    g = t(915089),
    E = t(410540),
    C = t(7584),
    j = t(208971),
    y = t(46653),
    N = t(562153),
    b = t(183555),
    v = t(679492),
    P = t(633861),
    I = t(954040),
    _ = t(403777),
    U = t(462887),
    L = t(298737),
    V = t(413599),
    M = t(403362),
    $ = t(427262),
    k = t(448613),
    O = t(866665),
    w = t(460905),
    H = t(110384),
    D = t(365199),
    Y = t(101555),
    F = t(570287),
    B = t(518477),
    Q = t(146587),
    K = t(47119);
let z = {
        [B.dS.AVATAR]: () => Q.intl.string(Q.t["fEUP/i"]),
        [B.dS.STATUS]: () => Q.intl.string(Q.t.TKdBC8),
        [B.dS.ACTIVITY]: () => Q.intl.string(Q.t.bSe71F),
    },
    q = {
        [B.dS.AVATAR]: () => Q.intl.string(Q.t.xvN0fV),
        [B.dS.STATUS]: () => Q.intl.string(Q.t["C/vzS7"]),
        [B.dS.ACTIVITY]: () => Q.intl.string(Q.t.ObfsSj),
    };
function G(e) {
    let {
            user: n,
            sourceType: t,
            isVisible: r,
            isExpandable: s,
            interactionSourceId: u,
            targetRef: c,
            onAction: d,
            renderMoreButtonPopout: S,
        } = e,
        f = a.useRef(null),
        A = (0, o.bG)([y.default], () => y.default.getId() === n.id),
        T = (0, F.A)(n.id),
        { onInteraction: h, onInteractionPopoutTargetRefChange: m } = (0, v.Pq)();
    return n.bot || A || !T
        ? null
        : (0, l.jsxs)(Y.Ay, {
              className: i()(K.oO, {
                  [K.RK]: r,
                  [K.lu]: s,
                  [K.U7]: t === B.dS.STATUS,
                  [K.nL]: t === B.dS.AVATAR,
                  [K.bt]: t === B.dS.ACTIVITY,
              }),
              children: [
                  (0, l.jsx)(O.m, {
                      asContainer: !0,
                      text: Q.intl.string(Q.t.nhaI4b),
                      shouldShow: r,
                      delay: 0,
                      ariaHidden: !0,
                      children: (0, l.jsx)(Y.$n, {
                          onClick: function () {
                              (m(c),
                                  t === B.dS.AVATAR
                                      ? d({ action: "PRESS_REACT_AVATAR" })
                                      : t === B.dS.STATUS
                                        ? d({ action: "PRESS_REACT_CUSTOM_STATUS" })
                                        : d({ action: "PRESS_REACT_ACTIVITY" }),
                                  h?.({ interactionType: B.AQ.REACT, interactionSource: t, interactionSourceId: u }));
                          },
                          className: K.x6,
                          "aria-label": z[t](),
                          "aria-haspopup": "dialog",
                          children: (0, l.jsx)(w.ReactionIcon, { size: "xs", className: K.Kk }),
                      }),
                  }),
                  (0, l.jsx)(O.m, {
                      asContainer: !0,
                      text: Q.intl.string(Q.t.RmDYKK),
                      shouldShow: r,
                      delay: 0,
                      ariaHidden: !0,
                      children: (0, l.jsx)(Y.$n, {
                          onClick: function () {
                              (m(c),
                                  t === B.dS.AVATAR
                                      ? d({ action: "PRESS_REPLY_AVATAR" })
                                      : t === B.dS.STATUS
                                        ? d({ action: "PRESS_REPLY_CUSTOM_STATUS" })
                                        : d({ action: "PRESS_REPLY_ACTIVITY" }),
                                  h?.({ interactionType: B.AQ.REPLY, interactionSource: t, interactionSourceId: u }));
                          },
                          className: K.x6,
                          "aria-label": q[t](),
                          "aria-haspopup": "dialog",
                          children: (0, l.jsx)(H.ArrowAngleLeftUpIcon, { size: "xs", className: K.Kk }),
                      }),
                  }),
                  S?.((e) =>
                      (0, l.jsx)(O.m, {
                          asContainer: !0,
                          text: Q.intl.string(Q.t["UKOtz+"]),
                          shouldShow: r,
                          delay: 0,
                          ariaHidden: !0,
                          children: (0, l.jsx)(Y.$n, {
                              ref: f,
                              ...e,
                              onClick: function () {
                                  (m(f), e.onClick?.());
                              },
                              className: K.x6,
                              "aria-label": Q.intl.string(Q.t["UKOtz+"]),
                              children: (0, l.jsx)(D.MoreHorizontalIcon, { size: "xs", className: K.Kk }),
                          }),
                      }),
                  ),
              ],
          });
}
var W = t(939496),
    J = t(307731),
    X = t(818348),
    Z = t(650583),
    ee = t(954024);
function en(e) {
    let {
            user: n,
            guildId: t,
            entry: r,
            sourceType: i,
            sourceDetails: s,
            setPopoutRef: u,
            onAction: c,
            onClose: d,
        } = e,
        { resetInteraction: S, setInteractionToast: f } = (0, v.Pq)(),
        { theme: A } = (0, W.E)(),
        T = (0, o.bG)([V.A], () => V.A.theme),
        h = (0, U.M)(T) ? !(0, U.M)(A) : (0, U.M)(A),
        m = a.useRef(null);
    return (
        a.useEffect(() => {
            u?.(m?.current);
        }, [m, u]),
        a.useEffect(() => {
            function e(e) {
                e.key === Z.dh.ESCAPE && (e.stopPropagation(), S());
            }
            return (
                document.addEventListener("keydown", e),
                () => {
                    document.removeEventListener("keydown", e);
                }
            );
        }, [d, S]),
        (0, l.jsx)(L.A, {
            location: "user_profile_react",
            legacyHeaderClassName: h ? ee.X : void 0,
            guildId: t ?? void 0,
            closePopout: X.tE,
            onSelectEmoji: async (e) => {
                let { emoji: t, willClose: l } = e;
                (await (async function (e) {
                    if (null == e) return;
                    i === B.dS.AVATAR
                        ? c({ action: "SEND_REACT_AVATAR" })
                        : i === B.dS.STATUS
                          ? c({ action: "SEND_REACT_CUSTOM_STATUS" })
                          : c({ action: "SEND_REACT_ACTIVITY" });
                    let t = (function (e) {
                        let { emoji: n, username: t, sourceType: l, sourceDetails: a } = e,
                            r = `:${n.name}:`;
                        switch (l) {
                            case B.dS.ACTIVITY:
                                let i = Q.intl.formatToPlainString(Q.t.EUFEJt, { username: t }),
                                    s = `
> ${a}`;
                                return null != a
                                    ? `> -# *${i}*${s}
${r}`
                                    : `> -# *${i}*
${r}`;
                            case B.dS.AVATAR:
                                let o = Q.intl.formatToPlainString(Q.t.E6H15q, { username: t });
                                return `> -# *${o}*
${r}`;
                            case B.dS.STATUS:
                                let u = Q.intl.formatToPlainString(Q.t.XPQgL2, { username: t }),
                                    c = `
> ${a}`;
                                return null != a
                                    ? `> -# *${u}*${c}
${r}`
                                    : `> -# *${u}*
${r}`;
                            default:
                                (0, M.xb)(l);
                        }
                    })({ emoji: e, username: $.Ay.getName(n), sourceType: i, sourceDetails: s });
                    f(null);
                    try {
                        await (0, k.p)({
                            userId: n.id,
                            content: t,
                            location: "UserProfileReactPopout",
                            openChannel: !1,
                            whenReady: !1,
                            entry: r,
                        });
                    } catch (e) {}
                    f(B.AQ.REACT);
                })(t),
                    l && (S(), d?.()));
            },
            pickerIntention: J.EmojiIntention.PROFILE,
        })
    );
}
var et = t(478437),
    el = t(305866),
    ea = t(355622),
    er = t(408018),
    ei = t(152678),
    es = t(95701),
    eo = t(767523);
let eu = (0, es.createChannelRecord)({ id: "1", type: et.r.DM });
function ec(e) {
    let {
            user: n,
            guildId: t,
            channelId: r,
            sourceType: s,
            sourceDetails: o,
            setPopoutRef: u,
            modalKey: c,
            onAction: d,
            onClose: S,
            entry: f,
        } = e,
        { resetInteraction: A, setInteractionToast: T } = (0, v.Pq)(),
        { primaryColor: h } = (0, W.E)(),
        [m, x] = a.useState(""),
        [p, R] = a.useState((0, er.x7)(m)),
        g = a.useRef(!1),
        E = a.useRef(null),
        C = a.useCallback(
            (e) => {
                e.key === Z.dh.ESCAPE && (e.stopPropagation(), A());
            },
            [A],
        );
    a.useEffect(() => {
        u?.(E?.current);
    }, [E, u]);
    let j = { [eo.h5]: s === B.dS.STATUS, [eo.my]: s === B.dS.AVATAR, [eo.Eb]: s === B.dS.ACTIVITY };
    return (0, l.jsx)(el.l, {
        ref: E,
        onKeyDown: C,
        children: (0, l.jsx)("div", {
            className: i()(eo.kL, j, { [eo.GE]: null != h }),
            children: (0, l.jsx)(ei.Ay, {
                parentModalKey: c,
                emojiPickerCloseOnModalOuterClick: !0,
                className: eo.hF,
                innerClassName: eo.rn,
                editorClassName: eo.EN,
                type: ea.oU.USER_PROFILE_REPLY,
                placeholder: Q.intl.formatToPlainString(
                    (function (e) {
                        switch (e) {
                            case B.dS.ACTIVITY:
                                return Q.t.Qn081O;
                            case B.dS.AVATAR:
                                return Q.t.xGNPFK;
                            case B.dS.STATUS:
                                return Q.t.g9BTCM;
                            default:
                                (0, M.xb)(e);
                        }
                    })(s),
                    { username: N.Ay.getName(t, r, n) },
                ),
                channel: eu,
                textValue: m,
                richValue: p,
                onChange: (e, n, t) => {
                    n !== m && (x(n), R(t));
                },
                focused: g.current,
                onFocus: () => {
                    g.current = !0;
                },
                onSubmit: async (e) => {
                    let { value: t } = e,
                        l = t.trim();
                    if (0 === l.length) return { shouldClear: !1, shouldRefocus: !1 };
                    try {
                        return (
                            await (async function (e) {
                                if (null == e) return;
                                s === B.dS.AVATAR
                                    ? d({ action: "SEND_REPLY_AVATAR" })
                                    : s === B.dS.STATUS
                                      ? d({ action: "SEND_REPLY_CUSTOM_STATUS" })
                                      : d({ action: "SEND_REPLY_ACTIVITY" });
                                let t = (function (e) {
                                    let { input: n, username: t, sourceType: l, sourceDetails: a } = e;
                                    switch (l) {
                                        case B.dS.ACTIVITY:
                                            let r = Q.intl.formatToPlainString(Q.t.WmvMCo, { username: t }),
                                                i = `
> ${a}`;
                                            return null != a
                                                ? `> -# *${r}*${i}
${n}`
                                                : `> -# *${r}*
${n}`;
                                        case B.dS.AVATAR:
                                            let s = Q.intl.formatToPlainString(Q.t.lpaBsB, { username: t });
                                            return `> -# *${s}*
${n}`;
                                        case B.dS.STATUS:
                                            let o = Q.intl.formatToPlainString(Q.t.lFXgFV, { username: t }),
                                                u = `
> ${a}`;
                                            return null != a
                                                ? `> -# *${o}*${u}
${n}`
                                                : `> -# *${o}*
${n}`;
                                        default:
                                            (0, M.xb)(l);
                                    }
                                })({ input: e, username: $.Ay.getName(n), sourceType: s, sourceDetails: o });
                                T(null);
                                try {
                                    await (0, k.p)({
                                        userId: n.id,
                                        content: t,
                                        location: "UserProfileReplyPopout",
                                        openChannel: !1,
                                        whenReady: !1,
                                        entry: f,
                                    });
                                } catch (e) {}
                                T(B.AQ.REPLY);
                            })(l),
                            A(),
                            S?.(),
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
var ed = t(996988);
function eS(e) {
    let { user: n, guildId: t, channelId: a, themeType: r, onClose: i, children: s, ...o } = e,
        {
            interactionType: u,
            interactionSource: c,
            resetInteraction: d,
            interactionSourceId: S,
            interactionPopoutTargetRef: f,
        } = (0, v.Pq)(),
        A = r === ed.d.MODAL_V2 ? (0, _.n1)(n.id, t) : void 0,
        T = c === o.sourceType && u === B.AQ.REACT,
        h = c === o.sourceType && u === B.AQ.REPLY,
        m = (T || h) && S === o.sourceId;
    return (0, l.jsx)(P.N.Provider, {
        value: null,
        children: (0, l.jsx)(I.Y, {
            targetElementRef: f ?? void 0,
            renderPopout: (e) => {
                let { setPopoutRef: s } = e;
                return (0, l.jsx)(T ? en : ec, {
                    user: n,
                    guildId: t,
                    channelId: a,
                    themeType: r,
                    onClose: i,
                    modalKey: A,
                    setPopoutRef: s,
                    ...o,
                });
            },
            onRequestClose: () => {
                (d(), i?.());
            },
            shouldShow: m,
            ...(function (e) {
                let { interactionType: n, interactionSource: t, themeType: l } = e;
                return n === B.AQ.REACT
                    ? { position: "left", align: "top", animationPosition: "right", spacing: 8 }
                    : l === ed.d.MODAL_V2 || t === B.dS.ACTIVITY
                      ? { position: "bottom", align: "center", animationPosition: "top", spacing: 6 }
                      : { position: "bottom", align: "left", animationPosition: "top", spacing: 6 };
            })({ interactionType: u, interactionSource: c, themeType: r }),
            children: s,
        }),
    });
}
var ef = t(22231),
    eA = t(241326),
    eT = t(253932),
    eh = t(969603);
function em(e) {
    let {
            className: n,
            ref: t,
            tooltipText: a,
            onClick: r,
            shouldDelayTooltip: s,
            disabled: u,
            "aria-label": c,
            "aria-haspopup": d,
            "aria-expanded": S,
            "aria-controls": f,
            icon: A,
            variant: T,
            onMouseDown: h,
            onMouseEnter: x,
            onKeyDown: p,
        } = e,
        R = (0, o.bG)([m.Ay], () => (!s || m.Ay.useReducedMotion || m.Ay.keyboardModeEnabled ? 0 : 300));
    return (0, l.jsx)(O.m, {
        asContainer: !0,
        text: a,
        delay: R,
        ariaHidden: !0,
        children: (0, l.jsx)(Y.$n, {
            ref: t,
            className: i()(eh.button, eh[T], n),
            disabled: u,
            "aria-label": c ?? a,
            "aria-haspopup": d,
            "aria-expanded": S,
            "aria-controls": f,
            onClick: r,
            onMouseDown: h,
            onMouseEnter: x,
            onKeyDown: p,
            children: (0, l.jsx)(A, { size: "xs", colorClass: eh.icon }),
        }),
    });
}
function ex(e) {
    let { className: n, children: t } = e;
    return (0, l.jsx)(Y.Ay, { className: i()(eh.bar, n), children: t });
}
var ep = t(777357);
function eR(e) {
    let { isVisible: n, isExpandable: r, onCloseProfile: s, editButtonRef: o } = e,
        { analyticsLocations: u } = (0, R.Ay)(),
        { trackUserProfileAction: d } = (0, b.NJ)(),
        S = a.useRef(null),
        { themeType: f } = (0, W.E)();
    return (0, l.jsxs)(ex, {
        className: i()(ep.oO, { [ep.RK]: n, [ep.lu]: r }),
        children: [
            (0, l.jsx)(em, {
                variant: "custom-status",
                ref: o,
                tooltipText: Q.intl.string(Q.t.bt75uw),
                shouldDelayTooltip: r,
                onClick: function () {
                    (d({ action: "PRESS_EDIT_CUSTOM_STATUS" }),
                        (function (e) {
                            let { analyticsLocations: n, stackingBehavior: a, returnRef: r } = e;
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        t.e(775417),
                                        t.e(608733),
                                        t.e(25300),
                                        t.e(437965),
                                        t.e(275363),
                                        t.e(875762),
                                        t.e(526807),
                                        t.e(826240),
                                        t.e(455924),
                                        t.e(250478),
                                        t.e(993610),
                                        t.e(356296),
                                        t.e(220287),
                                        t.e(428367),
                                        t.e(655552),
                                        t.e(772163),
                                        t.e(748370),
                                    ]).then(t.bind(t, 431273));
                                    return (t) => (0, l.jsx)(e, { ...t, sourceAnalyticsLocations: n, returnRef: r });
                                },
                                null != a ? { stackingBehavior: a } : void 0,
                            );
                        })({
                            analyticsLocations: u,
                            stackingBehavior: f === ed.d.MODAL_V2 ? "stack" : void 0,
                            returnRef: o,
                        }),
                        s?.());
                },
                "aria-label": Q.intl.string(Q.t.QdHxos),
                "aria-haspopup": "dialog",
                icon: ef.PencilIcon,
            }),
            (0, l.jsx)(em, {
                variant: "custom-status",
                ref: S,
                tooltipText: Q.intl.string(Q.t.VkKicb),
                shouldDelayTooltip: r,
                onClick: function () {
                    (d({ action: "PRESS_CLEAR_CUSTOM_STATUS" }),
                        eT.G2.updateSetting(void 0),
                        requestAnimationFrame(() => o.current?.focus()));
                },
                "aria-label": Q.intl.string(Q.t.wfYTHe),
                icon: eA.TrashIcon,
            }),
        ],
    });
}
var eg = t(502622);
function eE(e) {
    let { children: n, className: t } = e;
    return (0, l.jsx)("div", {
        className: i()(eg.nL, t),
        children: (0, l.jsx)("div", {
            className: eg.A7,
            children: (0, l.jsx)("span", { className: eg.vW, children: n }),
        }),
    });
}
function eC(e) {
    let { onCloseProfile: n, prompt: a, addButtonRef: r, ref: s } = e,
        o = (0, g.GV)(),
        { analyticsLocations: u } = (0, R.Ay)(),
        { trackUserProfileAction: T } = (0, b.NJ)(),
        { themeType: h } = (0, W.E)(),
        m = null != a ? a.label() : Q.intl.string(Q.t.evw0oz),
        x = (0, l.jsxs)("div", {
            className: eg.Qs,
            children: [
                (0, l.jsx)(d.CirclePlusIcon, { size: "xs", className: eg.Tw, colorClass: eg.qv }),
                (0, l.jsx)(S.E, { variant: "body-sm/normal", className: i()(eg.ch, null != a && eg.R9), children: m }),
            ],
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(eE, { children: x }),
            (0, l.jsx)("div", {
                className: i()(eg.kL, eg.LL),
                ref: s,
                children: (0, l.jsx)(f.D, {
                    innerRef: r,
                    className: eg.A7,
                    "aria-label": Q.intl.string(Q.t["zrpF/b"]),
                    "aria-describedby": o,
                    onClick: function () {
                        (T({ action: "PRESS_ADD_CUSTOM_STATUS" }),
                            n?.(),
                            (0, c.mM)(
                                async () => {
                                    let { default: e } = await Promise.all([
                                        t.e(775417),
                                        t.e(608733),
                                        t.e(25300),
                                        t.e(437965),
                                        t.e(275363),
                                        t.e(875762),
                                        t.e(526807),
                                        t.e(826240),
                                        t.e(455924),
                                        t.e(250478),
                                        t.e(993610),
                                        t.e(356296),
                                        t.e(220287),
                                        t.e(428367),
                                        t.e(655552),
                                        t.e(772163),
                                        t.e(748370),
                                    ]).then(t.bind(t, 431273));
                                    return (n) =>
                                        (0, l.jsx)(e, { ...n, sourceAnalyticsLocations: u, prompt: a, returnRef: r });
                                },
                                h === ed.d.MODAL_V2 ? { stackingBehavior: "stack" } : void 0,
                            ));
                    },
                    focusProps: { ringClassName: eg.hN },
                    children: (0, l.jsxs)("span", {
                        className: i()(eg.vW, eg.vk),
                        children: [
                            (0, l.jsx)(d.CirclePlusIcon, { size: "xs", className: eg.Tw, colorClass: eg.qv }),
                            (0, l.jsxs)(A.A, { id: o, children: [Q.intl.string(Q.t.EVV6uZ), ": ", m] }),
                            (0, l.jsx)(S.E, {
                                variant: "body-sm/normal",
                                className: i()(eg.ch, null != a && eg.R9),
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
function ej(e) {
    let {
            emoji: n,
            text: t,
            statusLabel: r,
            themeType: c,
            animate: d,
            className: p,
            referenceClassName: R,
            renderToolbar: E,
            onShowToolbar: C,
            placeholderText: j,
            hasEntered: y = !0,
            ref: N,
        } = e,
        P = (0, v.NR)(),
        { trackUserProfileAction: I } = (0, b.NJ)(),
        _ = 1.25 * (null != n),
        U = 36 + _,
        L = 144 + _,
        V = a.useRef(null),
        M = a.useRef(null),
        $ = a.useRef(null),
        k = (0, g.GV)(),
        O = a.useRef(U),
        w = a.useRef(U),
        H = null != n && null == t,
        [D, Y] = a.useState(!1),
        [F, B] = a.useState(!0),
        [K, z] = a.useState(!H && y),
        [q, G] = a.useState(!1),
        W = y && D,
        J = c === ed.d.MODAL_V2,
        X = a.useCallback((e) => (J ? e : Math.min(e, L)), [L, J]),
        Z = (0, o.bG)([m.Ay], () => m.Ay.useReducedMotion),
        [ee] = a.useState(() => new u.Ep());
    (a.useEffect(() => () => ee.stop(), [ee]),
        a.useEffect(() => {
            P?.onInteractionPopoutTargetRefChange(V);
        }, [P]));
    let [en, et] = (0, T.z)(() => ({ maxHeight: `${O.current}px`, config: { clamp: !0, duration: 150 } }));
    function el(e) {
        K &&
            (G(e),
            e
                ? et({ maxHeight: `${X(w.current)}px`, delay: 300 * !Z, config: { clamp: !0, duration: 150 * !Z } })
                : et({ maxHeight: `${Math.min(O.current, U)}px`, delay: 0 }),
            Z ? B(!e) : ee.start(e ? 300 : 150, () => B(!e)));
    }
    a.useLayoutEffect(() => {
        if ((Y(!0), null == M.current || null == $.current || !W)) return;
        let e = M.current.getBoundingClientRect().height,
            n = $.current.getBoundingClientRect().height,
            t = X(n);
        (z(t > e), (O.current = e), (w.current = n), et({ maxHeight: `${F ? Math.min(O.current, U) : t}px` }));
    }, [W, t, n, et, F, U, X]);
    let ea =
            null != n
                ? (0, l.jsx)(x.A, { emoji: n, animate: d, hideTooltip: !1, tooltipDelay: 300, className: eg.H0 })
                : null,
        er = null != t ? (0, l.jsx)(S.E, { variant: "body-sm/normal", className: eg.qS, children: t }) : null,
        ei =
            void 0 !== j && null == n
                ? (0, l.jsx)(S.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      "aria-label": `${Q.intl.string(Q.t.EVV6uZ)}: ${j}`,
                      className: i()(eg.qS, eg.R9),
                      children: j ?? "",
                  })
                : null,
        es = null == er || "" === t ? ei : er,
        eo = (0, l.jsxs)("div", { className: eg.Qs, children: [ea, es] }),
        eu = (0, l.jsxs)("div", { ref: M, className: i()(eg.Qs, eg.mj), children: [ea, es] }),
        ec = (0, l.jsxs)("div", { ref: $, className: i()(eg.Qs, eg.m2, eg.mj), children: [ea, es] }),
        eS = Q.intl.string(q ? Q.t.fFaN1b : Q.t.xPkLPy),
        ef = K
            ? (0, l.jsx)(A.A, {
                  showOnFocus: !0,
                  children: (0, l.jsx)(f.D, {
                      className: eg.uJ,
                      "aria-label": eS,
                      "aria-controls": k,
                      "aria-expanded": q,
                      onClick: () => el(!q),
                      focusProps: { ringClassName: eg.o5 },
                      children: (0, l.jsx)(h.ChevronSmallDownIcon, {
                          size: "xs",
                          color: "currentColor",
                          className: q ? eg.DE : void 0,
                      }),
                  }),
              })
            : null,
        eA = (0, l.jsx)("div", {
            ref: N,
            className: eg.A7,
            role: "group",
            "aria-label": r,
            children: (0, l.jsx)("span", {
                className: eg.vW,
                children: (0, l.jsxs)(s.animated.div, {
                    id: k,
                    style: en,
                    className: i()(eg.Qs, { [eg.m2]: !F && J, [eg.p$]: !F && !J }),
                    children: [ea, es],
                }),
            }),
        }),
        eT = (0, l.jsxs)(eE, { className: R, children: [eo, eu, ec] });
    return null == C
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  eT,
                  (0, l.jsxs)("div", {
                      ref: V,
                      className: i()(eg.kL, p),
                      onMouseEnter: () => {
                          (I({ action: "HOVER_CUSTOM_STATUS" }), el(!0));
                      },
                      onMouseLeave: () => {
                          el(!1);
                      },
                      children: [eA, E?.(K), ef],
                  }),
              ],
          })
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  eT,
                  (0, l.jsxs)("div", {
                      ref: V,
                      className: i()(eg.kL, p),
                      onFocus: () => {
                          C(!0);
                      },
                      onBlur: (e) => {
                          V.current?.contains(e.relatedTarget) || C(!1);
                      },
                      onMouseEnter: () => {
                          (I({ action: "HOVER_CUSTOM_STATUS" }), C(!0), el(!0));
                      },
                      onMouseLeave: () => {
                          (C(!1), el(!1));
                      },
                      children: [eA, E?.(K), ef],
                  }),
              ],
          });
}
function ey(e) {
    let { emoji: n, text: t, onCloseProfile: r, editButtonRef: s, className: o, ref: u, ...c } = e,
        [d, S] = a.useState(!1);
    return (0, l.jsx)(ej, {
        ...c,
        ref: u,
        emoji: n,
        text: t,
        className: i()(eg.LL, o),
        onShowToolbar: S,
        renderToolbar: (e) => (0, l.jsx)(eR, { isVisible: d, isExpandable: e, onCloseProfile: r, editButtonRef: s }),
    });
}
function eN(e) {
    let n,
        { emoji: t, text: r, user: s, guildId: o, channelId: u, themeType: c, className: d, ...S } = e,
        { trackUserProfileAction: f } = (0, b.NJ)(),
        { interactionType: A, interactionSource: T, resetInteraction: h } = (0, v.Pq)(),
        m = T === B.dS.STATUS && A === B.AQ.REACT,
        x = T === B.dS.STATUS && A === B.AQ.REPLY,
        p = m || x,
        R = a.useRef(null),
        g = a.useRef(t),
        E = a.useRef(r);
    a.useEffect(() => {
        T === B.dS.STATUS && ((g.current !== t || E.current !== r) && h(), (g.current = t), (E.current = r));
    }, [T, h, t, r]);
    let [j, y] = a.useState(!1),
        N = a.useCallback(
            (e) => {
                (e || !p) && y(e);
            },
            [p],
        );
    return (0, l.jsx)(eS, {
        user: s,
        guildId: o,
        channelId: u,
        themeType: c,
        sourceDetails:
            ((n = null == t ? null : null != t.id ? `\`:${t.name}:\`` : C.Ay.translateSurrogatesToInlineEmoji(t.name)),
            null == r ? n : null == n ? r : `${n} ${r}`),
        sourceType: B.dS.STATUS,
        onAction: f,
        onClose: () => y(!1),
        children: () =>
            (0, l.jsx)(ej, {
                ...S,
                ref: R,
                emoji: t,
                text: r,
                themeType: c,
                className: i()(d, { [eg.zf]: p }),
                onShowToolbar: N,
                renderToolbar: (e) =>
                    (0, l.jsx)(G, {
                        targetRef: R,
                        user: s,
                        sourceType: B.dS.STATUS,
                        isVisible: j && !p,
                        isExpandable: e,
                        onAction: f,
                    }),
            }),
    });
}
let eb = function (e) {
    let { ref: n, ...t } = e,
        {
            user: r,
            guildId: i,
            channelId: s,
            onCloseProfile: u,
            previewText: c,
            previewEmoji: d,
            placeholderText: S,
            prompt: f,
            disableToolbar: A = !1,
            ...T
        } = t,
        h = (0, E.A)(r.id),
        { analyticsLocations: m } = (0, R.Ay)(p.A.USER_PROFILE_CUSTOM_STATUS_BUBBLE),
        x = a.useRef(null),
        g = null != c || null != d,
        C = (0, j.G)(g ? c : h?.state),
        b = (0, o.bG)([y.default], () => y.default.getId() === r.id),
        v = b && !A,
        P = N.Ay.useName(i, s, r),
        I = b ? Q.intl.string(Q.t.SlKMnR) : Q.intl.formatToPlainString(Q.t["91lTRe"], { name: P }),
        _ = !b && !r.bot && !A;
    if (g) {
        let e = null != C && "" !== C ? C : null;
        return (0, l.jsx)(R.f5, {
            value: m,
            children: (0, l.jsx)(ej, { emoji: d ?? null, text: e, statusLabel: I, placeholderText: S, ref: n, ...T }),
        });
    }
    let U = h?.emoji ?? null,
        L = null != C && "" !== C ? C : null;
    return null != U || null != L || v
        ? null == U && null == L
            ? (0, l.jsx)(R.f5, {
                  value: m,
                  children: (0, l.jsx)(eC, { onCloseProfile: u, prompt: f, ref: n, addButtonRef: x }),
              })
            : _
              ? (0, l.jsx)(R.f5, {
                    value: m,
                    children: (0, l.jsx)(eN, {
                        user: r,
                        guildId: i,
                        channelId: s,
                        emoji: U,
                        text: L,
                        statusLabel: I,
                        ...T,
                    }),
                })
              : v
                ? (0, l.jsx)(R.f5, {
                      value: m,
                      children: (0, l.jsx)(ey, {
                          emoji: U,
                          text: L,
                          statusLabel: I,
                          onCloseProfile: u,
                          editButtonRef: x,
                          ref: n,
                          ...T,
                      }),
                  })
                : (0, l.jsx)(R.f5, {
                      value: m,
                      children: (0, l.jsx)(ej, { emoji: U, text: L, statusLabel: I, ref: n, ...T }),
                  })
        : null;
};
