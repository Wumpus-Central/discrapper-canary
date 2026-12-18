n.d(t, { Sb: () => eH, TC: () => eW, GG: () => eB, Hy: () => ez, Ay: () => eY });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(536637),
    o = n.n(a),
    u = n(855986),
    c = n(646514),
    d = n(695366),
    g = n(834730),
    m = n(534514),
    A = n(993077),
    E = n(289873),
    h = n(270003),
    S = n(452027),
    f = n(73153),
    p = n(964486),
    b = n(793574),
    x = n(688810),
    T = n(531260),
    I = n(143133),
    _ = n(235986),
    y = n(769015),
    N = n(778705),
    C = n(832946),
    v = n(287809),
    j = n(129230),
    O = n(975571),
    D = n(927578),
    P = n(83617),
    R = n(543767),
    L = n(526292),
    U = n(155984),
    G = n(887257),
    M = n(131168),
    w = n(331322),
    V = n(805251),
    k = n(192308),
    F = n(43990),
    W = n(315629),
    B = n(158032),
    z = n(856383),
    H = n(427262),
    Y = n(139665),
    K = n(473702),
    q = n(59784),
    X = n(233317),
    Z = n(622017),
    Q = n(113090),
    J = n(778712),
    $ = n(97808),
    ee = n(123292),
    et = n(950305),
    en = n(854627),
    ei = n(707328),
    es = n(146587),
    el = n(443543);
function er(e) {
    let { user: t, isOwnUser: n, label: l, removeButton: a, isFaded: o } = e,
        { avatarSrc: u, eventHandlers: c } = (0, en.A)({ userId: t?.id, size: J._3.SIZE_24 }),
        d = (0, H.$3)(t),
        [m, A] = s.useState(!1);
    return (0, i.jsxs)("div", {
        className: r()(el.kL, { [el.RE]: null != a }),
        onMouseEnter: () => A(!0),
        onMouseLeave: () => A(!1),
        children: [
            (0, i.jsxs)("div", {
                className: r()(el.TT, { [el.zj]: o }),
                children: [
                    (0, i.jsx)($.eu, { className: el.my, src: u, "aria-label": d, size: J._3.SIZE_24, ...c }),
                    (0, i.jsxs)(g.E, {
                        className: el.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: [d, !!n && ` (${es.intl.string(es.t.LuZzxn)})`],
                    }),
                    null != l &&
                        (0, i.jsxs)(g.E, {
                            className: el.Pf,
                            variant: "body-sm/medium",
                            color: "text-subtle",
                            children: [(0, i.jsx)("span", { className: el.me, children: "\xb7" }), l],
                        }),
                ],
            }),
            null != a &&
                m &&
                (0, i.jsx)("div", {
                    className: el.dM,
                    children: (0, i.jsx)(ee.Q, {
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        text: a.label,
                        onClick: a.onRemove,
                    }),
                }),
        ],
    });
}
function ea(e) {
    let { user: t, isOwnUser: n } = e;
    return (0, i.jsx)(er, { user: t, isOwnUser: n, label: es.intl.string(ei.default.vc2xys) });
}
function eo(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(er, {
        user: t,
        label: es.intl.string(ei.default.mnt50A),
        removeButton: { onRemove: n, label: es.intl.string(es.t.N86XcP) },
    });
}
function eu(e) {
    let { user: t, isOwnUser: n } = e;
    return (0, i.jsx)(er, { user: t, isOwnUser: n, label: es.intl.string(ei.default.mnt50A) });
}
function ec(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(er, {
        user: t,
        label: es.intl.string(ei.default["1RH5t9"]),
        isFaded: !0,
        removeButton: { onRemove: n, label: es.intl.string(ei.default["2blqtw"]) },
    });
}
function ed(e) {
    let { onInvite: t, canInvite: n } = e,
        [l, a] = s.useState(!1);
    return (0, i.jsxs)("div", {
        className: r()(el.kL, { [el.RE]: n }),
        onMouseEnter: () => a(!0),
        onMouseLeave: () => a(!1),
        children: [
            (0, i.jsxs)("div", {
                className: el.TT,
                children: [
                    (0, i.jsx)("div", {
                        className: r()(el.vG, el.my),
                        children: (0, i.jsx)(et.UserIcon, { size: "xxs", color: c.A.colors.ICON_SUBTLE }),
                    }),
                    (0, i.jsx)(g.E, {
                        className: el.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: es.intl.string(ei.default["/x7DVG"]),
                    }),
                ],
            }),
            l &&
                n &&
                (0, i.jsx)("div", {
                    className: el.dM,
                    children: (0, i.jsx)(ee.Q, {
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        text: es.intl.string(ei.default.O15JWp),
                        onClick: t,
                    }),
                }),
        ],
    });
}
var eg = n(682901),
    em = n(88001),
    eA = n(652215),
    eE = n(483769),
    eh = n(285613);
function eS() {
    return (0, i.jsx)(w.B, {
        direction: "horizontal",
        align: "center",
        justify: "space-between",
        gap: 10,
        padding: { top: 12, bottom: 12 },
        className: eh.wx,
        children: (0, i.jsxs)(w.B, {
            direction: "horizontal",
            align: "center",
            gap: 10,
            children: [
                (0, i.jsx)(m.D, { variant: "nitro-xs", children: (0, em.DP)() }),
                (0, i.jsx)(V.E, { type: "beta", variant: "expressive" }),
            ],
        }),
    });
}
function ef(e) {
    let { title: t, description: n, button: s } = e;
    return (0, i.jsxs)("div", {
        className: eh.bh,
        children: [
            (0, i.jsxs)(w.B, {
                direction: "vertical",
                gap: 8,
                className: eh.iQ,
                children: [
                    (0, i.jsx)(m.D, { variant: "heading-xl/semibold", children: t }),
                    (0, i.jsx)(g.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                ],
            }),
            (0, i.jsx)("div", { className: eh.UD, children: s }),
        ],
    });
}
function ep(e) {
    let { premiumGroupSubscriptionId: t, currentUser: s } = e;
    return (0, i.jsx)(F.$, {
        variant: "secondary",
        text: es.intl.string(ei.default.NCu2JD),
        onClick: function () {
            (0, k.mM)(async () => {
                let { default: e } = await n.e(392796).then(n.bind(n, 205463));
                return (n) => (0, i.jsx)(e, { ...n, premiumGroupSubscriptionId: t, currentUser: s });
            });
        },
    });
}
function eb(e) {
    let { currentUser: t } = e,
        { premiumGroupMembership: n, isLoading: s } = (0, Q.A)(),
        { premiumGroupMembers: l, isLoading: r } = (0, Z.A)(n?.subscriptionId ?? null);
    if (r || null == l || s || null == n) return (0, i.jsx)(E.y, {});
    let a = n.subscriptionId,
        o = n.currentPeriodEnd,
        { primary: u, members: c } = l,
        { title: d, description: g } = (function () {
            if (null == n) return { title: "", description: "" };
            switch (n.subscriptionStatus) {
                case eA.Dmq.CANCELED:
                    return {
                        title: es.intl.string(ei.default.mCwdPj),
                        description: es.intl.format(ei.default.wH9NYG, { endDate: o }),
                    };
                case eA.Dmq.PAUSED:
                    return {
                        title: es.intl.string(ei.default.IDyd1e),
                        description: es.intl.format(ei.default["8MfYhr"], {
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
                case eA.Dmq.PAST_DUE:
                case eA.Dmq.ACCOUNT_HOLD:
                case eA.Dmq.BILLING_RETRY:
                    return {
                        title: es.intl.string(ei.default.Duq8zp),
                        description: es.intl.format(ei.default["MHn/D6"], {
                            endDate: o,
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                    };
                default:
                    return {
                        title: es.intl.formatToPlainString(ei.default.xiUjMF, {
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                        description: es.intl.format(ei.default["2HEyqG"], {
                            primaryName: (0, H.$3)(u),
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(W.h, {
        className: eh.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(eS, {}),
            (0, i.jsxs)("div", {
                className: eh.wS,
                children: [
                    (0, i.jsx)(ef, {
                        title: d,
                        description: g,
                        button: (0, i.jsx)(ep, { premiumGroupSubscriptionId: a, currentUser: t }),
                    }),
                    (0, i.jsxs)(w.B, {
                        direction: "vertical",
                        padding: { left: 32, bottom: 12 },
                        gap: 0,
                        children: [
                            (0, i.jsx)(m.D, {
                                variant: "heading-xs/medium",
                                color: "text-strong",
                                className: eh.Or,
                                children: es.intl.string(ei.default["oqw/KW"]),
                            }),
                            (0, i.jsx)(ea, { user: u, isOwnUser: !1 }),
                            c.map((e) => (0, i.jsx)(eu, { user: e, isOwnUser: e.id === t?.id }, e.id)),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ex(e) {
    let {
        premiumGroupMembers: t,
        isLoadingPremiumGroupMembers: n,
        canInvite: s,
        onInvite: l,
        onRemoveMember: r,
        onRemoveInvitedUser: a,
        numTotalSeats: o,
        numUsedSeats: u,
        numAvailableInvites: c,
    } = e;
    if (n || null == t) return (0, i.jsx)(E.y, {});
    let { primary: d, members: A, invitedUsers: h } = t;
    return (0, i.jsxs)(w.B, {
        direction: "vertical",
        padding: { left: 32, bottom: 12 },
        gap: 0,
        children: [
            (0, i.jsxs)(w.B, {
                direction: "vertical",
                gap: 4,
                padding: { top: 12, left: 4, right: 4, bottom: 10 },
                children: [
                    (0, i.jsx)(m.D, {
                        variant: "heading-xs/medium",
                        color: "text-strong",
                        children: es.intl.string(ei.default["oqw/KW"]),
                    }),
                    (0, i.jsx)(g.E, {
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        children: es.intl.format(ei.default["/a/UoP"], { usedSeats: u, totalSeats: o }),
                    }),
                ],
            }),
            (0, i.jsx)(ea, { user: d, isOwnUser: !0 }),
            A.map((e) => (0, i.jsx)(eo, { user: e, onRemove: () => r(e) }, e.id)),
            h.map((e) => (0, i.jsx)(ec, { user: e, onRemove: () => a(e) }, e.id)),
            Array.from({ length: c }).map((e, t) =>
                (0, i.jsx)(ed, { onInvite: l, canInvite: s }, `seat-available-${t}`),
            ),
        ],
    });
}
function eT(e) {
    let { subscription: t, analyticsLocations: n, disabled: l = !1 } = e,
        [r, a] = s.useState(!1),
        o = s.useCallback(async () => {
            a(!0);
            try {
                await (0, B.Ir)(t, n);
            } catch (e) {
                z.A.captureException(e, { extra: { subscriptionId: t.id } });
            } finally {
                a(!1);
            }
        }, [t, n]);
    return (0, i.jsx)(F.$, {
        variant: "expressive",
        size: "md",
        text: es.intl.string(ei.default.EFTJMQ),
        onClick: o,
        loading: r,
        disabled: l,
    });
}
function eI(e) {
    let { canInvite: t, onInvite: n } = e;
    return (0, i.jsx)(F.$, {
        variant: "primary",
        size: "md",
        fullWidth: !0,
        text: es.intl.string(ei.default.Tcmclj),
        onClick: n,
        disabled: !t,
    });
}
function e_(e) {
    let {
            subscription: t,
            analyticsLocations: l,
            isContinuationEnabled: r,
            churnUserDiscountOffer: a,
            disabled: o,
        } = e,
        u = s.useCallback(() => {
            (0, k.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(489361),
                    n.e(216806),
                    n.e(363094),
                    n.e(162439),
                    n.e(594161),
                    n.e(435432),
                    n.e(80347),
                    n.e(52513),
                ]).then(n.bind(n, 336888));
                return (n) => (0, i.jsx)(e, { ...n, premiumSubscription: t, analyticsLocations: l });
            });
        }, [t, l]),
        c =
            r && a?.discountId === eg.Ki
                ? es.intl.formatToPlainString(eE.default.JsnZTi, { percent: a.discount.amount })
                : es.intl.string(ei.default.oO0EYw);
    return (0, i.jsx)(F.$, { variant: "secondary", size: "md", fullWidth: !0, text: c, onClick: u, disabled: o });
}
function ey(e) {
    let { subscription: t, analyticsLocations: l, churnUserDiscountOffer: r } = e,
        a = s.useCallback(() => {
            (0, k.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(489361),
                    n.e(216806),
                    n.e(363094),
                    n.e(162439),
                    n.e(594161),
                    n.e(435432),
                    n.e(80347),
                    n.e(52513),
                ]).then(n.bind(n, 336888));
                return (n) =>
                    (0, i.jsx)(e, {
                        ...n,
                        premiumSubscription: t,
                        analyticsLocations: l,
                        initialStep: K.g.CONFIRM_DISCOUNT,
                    });
            });
        }, [t, l]);
    return (0, i.jsx)(F.$, {
        variant: "secondary",
        size: "md",
        fullWidth: !0,
        text: es.intl.formatToPlainString(eE.default["eZa6K/"], { percent: r.discount.amount }),
        onClick: a,
    });
}
function eN(e) {
    let { subscription: t, analyticsLocations: l } = e,
        { premiumGroupMembers: r, isLoading: a } = (0, Z.A)(t.id),
        {
            numAvailableInvites: o,
            numTotalSeats: c,
            numUsedSeats: d,
        } = (0, u.cf)([X.A], () => ({
            numAvailableInvites: X.A.getNumAvailableInvites(),
            numTotalSeats: X.A.getNumTotalSeats(),
            numUsedSeats: X.A.getNumUsedSeats(),
        })),
        { status: g } = t,
        m = (0, Y.G)({ location: "PremiumGroupSubscriptionManageCard" }),
        { churnUserDiscountOffer: A } = (0, L.g5)(!m),
        E = A?.isApplied() === !0,
        h = (0, D.ki)(t),
        S = g === eA.Dmq.ACTIVE && null != t.renewalMutations,
        f = m && E && (h || S);
    function p() {
        (j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_INVITE_CLICKED, { subscription_id: t.id }),
            (0, k.mM)(async () => {
                let { default: e } = await Promise.all([n.e(614866), n.e(634508), n.e(490010), n.e(967884)]).then(
                    n.bind(n, 307399),
                );
                return (n) => (0, i.jsx)(e, { ...n, subscription: t });
            }));
    }
    let b = s.useMemo(() => !em.BE.includes(t.status) && o > 0, [t.status, o]),
        { title: x, description: T } = (function () {
            if (f)
                return {
                    title: es.intl.string(ei.default.KME8Q6),
                    description: es.intl.format(eE.default.sv43VQ, {
                        endDate: t.currentPeriodEnd,
                        premiumGroupProductName: (0, em.DP)(),
                    }),
                };
            switch (g) {
                case eA.Dmq.CANCELED:
                    return {
                        title: es.intl.string(ei.default.KME8Q6),
                        description: es.intl.format(ei.default["1sNA+Y"], {
                            endDate: t.currentPeriodEnd,
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                    };
                case eA.Dmq.PAUSED:
                    return {
                        title: es.intl.string(ei.default["4flKoC"]),
                        description: es.intl.format(ei.default["Q++BmO"], { premiumGroupProductName: (0, em.DP)() }),
                    };
                case eA.Dmq.PAST_DUE:
                case eA.Dmq.ACCOUNT_HOLD:
                case eA.Dmq.BILLING_RETRY:
                    return {
                        title: es.intl.string(ei.default.cfeFEt),
                        description: es.intl.format(ei.default["5+LPUW"], {
                            endDate: t.currentPeriodEnd,
                            helpCenterLink: em.TE,
                        }),
                    };
                default:
                    return {
                        title: es.intl.formatToPlainString(ei.default.NRCfnQ, {
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                        description: es.intl.format(ei.default.lvnrnb, {
                            totalSeats: 5,
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(W.h, {
        className: eh.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(eS, {}),
            (0, i.jsxs)("div", {
                className: eh.wS,
                children: [
                    (0, i.jsx)(ef, {
                        title: x,
                        description: T,
                        button: (function () {
                            if (h && !m) return (0, i.jsx)(eT, { subscription: t, analyticsLocations: l });
                            if (f) return (0, i.jsx)(eT, { subscription: t, analyticsLocations: l, disabled: !0 });
                            let e = h && A?.discountId === eg.Ki;
                            return (0, i.jsxs)(w.B, {
                                direction: "vertical",
                                gap: 12,
                                children: [
                                    (0, i.jsx)(eI, { canInvite: b, onInvite: p }),
                                    e
                                        ? (0, i.jsx)(ey, {
                                              subscription: t,
                                              analyticsLocations: l,
                                              churnUserDiscountOffer: A,
                                          })
                                        : (0, i.jsx)(e_, {
                                              subscription: t,
                                              analyticsLocations: l,
                                              isContinuationEnabled: m,
                                              churnUserDiscountOffer: A,
                                              disabled: h,
                                          }),
                                ],
                            });
                        })(),
                    }),
                    (0, i.jsx)(ex, {
                        premiumGroupMembers: r,
                        isLoadingPremiumGroupMembers: a,
                        canInvite: b,
                        onInvite: p,
                        onRemoveMember: function (e) {
                            (j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_REMOVE_MEMBER_CLICKED, {
                                subscription_id: t.id,
                                member_user_id: e.id,
                            }),
                                (0, k.mM)(async () => {
                                    let { default: s } = await n.e(521305).then(n.bind(n, 391040));
                                    return (n) => (0, i.jsx)(s, { ...n, subscriptionId: t.id, member: e });
                                }));
                        },
                        onRemoveInvitedUser: function (e) {
                            j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_CANCEL_INVITE_CLICKED, {
                                subscription_id: t.id,
                                invited_user_id: e.id,
                            });
                            let s = q.A.getInviteByUserId(e.id)?.invite;
                            (0, k.mM)(async () => {
                                let { default: l } = await n.e(815554).then(n.bind(n, 115225));
                                return (n) =>
                                    (0, i.jsx)(l, {
                                        ...n,
                                        subscriptionId: t.id,
                                        invitedUser: e,
                                        subscriptionGroupMemberId: s?.id,
                                    });
                            });
                        },
                        numTotalSeats: c,
                        numUsedSeats: d,
                        numAvailableInvites: o,
                    }),
                ],
            }),
        ],
    });
}
var eC = n(615029),
    ev = n(947418),
    ej = n(687944),
    eO = n(972710),
    eD = n(358787),
    eP = n(621031),
    eR = n(28863),
    eL = n(109681);
function eU(e) {
    let { subscription: t, renewalMutations: s, className: l, analyticsLocation: a } = e,
        o = (0, T.A)(),
        { analyticsLocations: u } = (0, x.Ay)(),
        c = (0, D.Zb)(t.planId),
        g = (0, Y.G)({ location: "SubscriptionRenewalMutationNotice", autoTrackExposure: c }),
        m = t.currentPeriodEnd;
    return (
        o.fractionalState === eg.xc.FP_SUB_PAUSED && (m = o.endsAt.toDate()),
        (0, i.jsxs)("div", {
            className: r()(eL.zr, l),
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: eL.G,
                }),
                (0, i.jsx)("div", {
                    className: eL.Qq,
                    children: es.intl.format(es.t.ar1cPl, {
                        planName: t.hasExternalPlanChange ? (0, D.OU)(s) : D.Ay.getDisplayName(s.planId),
                        date: m,
                    }),
                }),
                t.isPurchasedExternally
                    ? null
                    : (0, i.jsx)(eR.Anchor, {
                          onClick: (e) => {
                              (e.preventDefault(),
                                  c && g
                                      ? (0, k.mM)(async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(489361),
                                                n.e(216806),
                                                n.e(363094),
                                                n.e(162439),
                                                n.e(594161),
                                                n.e(435432),
                                                n.e(80347),
                                                n.e(52513),
                                            ]).then(n.bind(n, 336888));
                                            return (n) =>
                                                (0, i.jsx)(e, {
                                                    ...n,
                                                    premiumSubscription: t,
                                                    analyticsLocations: u,
                                                    analyticsLocation: a,
                                                    initialStep: K.g.CONFIRM,
                                                });
                                        })
                                      : (0, k.mM)(async () => {
                                            let { default: e } = await n.e(865975).then(n.bind(n, 702698));
                                            return (n) =>
                                                (0, i.jsx)(e, {
                                                    ...n,
                                                    subscription: t,
                                                    renewalMutations: s,
                                                    analyticsLocation: a,
                                                });
                                        }));
                          },
                          className: eL.Lu,
                          children: es.intl.string(es.t["ETE/oC"]),
                      }),
            ],
        })
    );
}
var eG = n(290782),
    eM = n(72536);
function ew() {
    return (
        s.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_missing_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eM.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eM.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(g.E, { className: eM.Cy, variant: "body-sm/normal", children: es.intl.string(es.t.xFHEMa) }),
            ],
        })
    );
}
function eV() {
    return (
        s.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eM.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eM.Sh,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(g.E, {
                    className: eM.Cy,
                    variant: "body-sm/normal",
                    children: es.intl.string(es.t["j+nuQZ"]),
                }),
            ],
        })
    );
}
function ek(e) {
    let { daysPastDue: t, subscription: n, openInvoiceId: l } = e,
        { analyticsLocations: r } = (0, x.Ay)(b.A.PAST_DUE_ONE_TIME_PAYMENT_METHOD_BANNER);
    return (
        s.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eM.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eM.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(g.E, {
                    className: eM.Cy,
                    variant: "body-sm/normal",
                    children: es.intl.format(es.t["0nbf/G"], {
                        daysPastDue: t,
                        paymentModalRedirect: () => {
                            (0, N.A)({ initialPlanId: n.planIdFromItems, openInvoiceId: l, analyticsLocations: r });
                        },
                    }),
                }),
            ],
        })
    );
}
function eF(e) {
    let { subscription: t, renewalInvoicePreview: n, openInvoice: s, className: l, fractionalPremiumInfo: a } = e;
    return (0, i.jsxs)("div", {
        className: r()(eM.KF, l),
        children: [
            (0, i.jsx)(m.D, {
                variant: "heading-sm/semibold",
                className: eM.QL,
                children: es.intl.string(es.t.KXQjfc),
            }),
            (0, i.jsx)("div", { children: D.Ay.getBillingInformationString(t, n, s, !1, a) }),
        ],
    });
}
function eW() {
    let e = (0, u.bG)([v.default], () => v.default.getCurrentUser()),
        t = null != e && e.isPremiumGroupMember();
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(m.D, {
                variant: "heading-lg/semibold",
                className: eM.Gf,
                children: es.intl.string(es.t["/gs+Pz"]),
            }),
            (0, i.jsx)("p", { className: eM.yV, children: es.intl.string(es.t.D8UpUo) }),
            !t &&
                (0, i.jsx)(A.Z, {
                    className: eM.wb,
                    type: A.Z.Types.CUSTOM,
                    children: (0, i.jsxs)(_.A, {
                        align: _.A.Align.CENTER,
                        children: [
                            (0, i.jsx)(y.A, { game: null, size: y.M.SMALL, className: eM.pV }),
                            (0, i.jsx)("span", { className: eM.O, children: es.intl.string(es.t.xCRgr1) }),
                        ],
                    }),
                }),
            t && (0, i.jsx)(eb, { currentUser: e }),
        ],
    });
}
function eB(e) {
    let t,
        {
            subscription: n,
            analyticsLocation: s,
            paymentSource: l,
            busy: a,
            fromStandaloneBillingPage: o,
            showInvalidPaymentMethod: u,
            showNoPaymentMethod: c,
            fetchedCurrentInvoicePreview: d,
            fetchedRenewalInvoicePreview: g,
            fetchedOpenInvoice: m,
            isPremiumGroup: A,
        } = e,
        { analyticsLocations: f } = (0, x.Ay)(b.A.SUBSCRIPTION_DETAILS),
        p = null != d ? {} : { subscriptionId: n.id, renewal: !0, analyticsLocations: f, analyticsLocation: s },
        [_] = (0, R.YV)(p);
    _ = d ?? _;
    let y =
            null != g
                ? {}
                : {
                      subscriptionId: n.id,
                      renewal: !0,
                      applyEntitlements: !0,
                      analyticsLocations: f,
                      analyticsLocation: s,
                  },
        [N] = (0, R.YV)(y);
    N = g ?? N;
    let C = (0, T.A)(),
        v = (0, M.p)(),
        { discountInfo: j } = (0, G.k)(),
        O = D.Ay.isBaseSubscriptionCanceled(n),
        U = (0, ev.v)(n, l);
    if (null == _ || null == N) return (0, i.jsx)(E.y, {});
    let w = U ? (0, L.Bv)(N) : null,
        V = null != w || (null != j && null != j.discountId && eg.i_.includes(j.discountId)),
        k = !O && null != j && j.discountId === eg.sC,
        F = U && ((O && null != v) || (!O && V));
    return (
        (t =
            k && null != j
                ? (0, i.jsx)(eC.A, {
                      subscription: n,
                      invoicePreview: N,
                      paymentSource: l,
                      discountInfo: j,
                      isLoading: a,
                      analyticsLocation: s,
                  })
                : F
                  ? (0, i.jsx)(ej.A, {
                        subscription: n,
                        invoicePreview: N,
                        paymentSource: l,
                        discountOffer: v,
                        renewalChurnDiscountInfo: w,
                        discountInfo: j,
                        isLoading: a,
                        analyticsLocation: s,
                    })
                  : (0, i.jsx)(eD.Ay, {
                        subscription: n,
                        currentInvoicePreview: _,
                        renewalInvoicePreview: N,
                        paymentSource: l,
                        busy: a,
                        analyticsLocation: s,
                    })),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: eM.fj,
                    children: [
                        !A && t,
                        (0, i.jsx)(eO.C, {
                            subscription: n,
                            renewalInvoicePreview: _,
                            fromStandaloneBillingPage: o,
                            fractionalPremiumInfo: C,
                            analyticsLocation: s,
                        }),
                    ],
                }),
                (0, i.jsx)("div", {
                    children: (0, i.jsx)(h.n, {
                        label: es.intl.string(es.t.Sb6wI1),
                        children: (0, i.jsxs)("div", {
                            className: eM.zH,
                            children: [
                                (0, i.jsx)(eF, {
                                    subscription: n,
                                    renewalInvoicePreview: N,
                                    className: eM.g4,
                                    fractionalPremiumInfo: C,
                                    openInvoice: m,
                                }),
                                (0, i.jsx)("div", {
                                    className: r()(eM.g4, { [eM.sE]: u }),
                                    children: (0, i.jsx)(S.D, {
                                        label:
                                            n.isPurchasedExternally && null != n.paymentGateway
                                                ? es.intl.formatToPlainString(
                                                      (0, I.dU)(es.t["rTk9v/"], eG.default.ysyLl5),
                                                      { paymentGatewayName: eA.qmC[n.paymentGateway] },
                                                  )
                                                : es.intl.string(es.t.iRzXKd),
                                        children: (0, i.jsx)(eP.A, {
                                            subscription: n,
                                            onPaymentSourceAdded: P.c_,
                                            highlightAddPaymentMethodButton: c || u,
                                            analyticsLocation: s,
                                            currentInvoicePreview: _,
                                            openInvoice: m,
                                        }),
                                    }),
                                }),
                            ],
                        }),
                    }),
                }),
            ],
        })
    );
}
let ez = new Set([eA.Dmq.ACTIVE, eA.Dmq.PAST_DUE, eA.Dmq.CANCELED, eA.Dmq.PAUSE_PENDING, eA.Dmq.PAUSED]);
function eH() {
    return (
        s.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_duplicate_subscriptions" });
        }, []),
        (0, i.jsxs)("div", {
            className: eM.oU,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(g.E, {
                    className: eM.dk,
                    variant: "body-sm/normal",
                    children: es.intl.format(es.t["6eXiiC"], { helpCenterLink: O.A.getArticleURL(eA.MVz.NITRO) }),
                }),
            ],
        })
    );
}
function eY(e) {
    let t,
        {
            subscription: n,
            subscriptions: l,
            paymentSource: r,
            busy: a,
            fromStandaloneBillingPage: c = !0,
            analyticsLocation: d,
            shouldRefetchInvoicesOnSubscriptionUpdate: g,
        } = e;
    null != l && null != l[0] && (n = l[0]);
    let A = (0, u.bG)([v.default], () => v.default.getCurrentUser()),
        { analyticsLocations: S } = (0, x.Ay)(b.A.SUBSCRIPTION_DETAILS),
        T = (0, M.p)(),
        _ = null != l ? l.slice(1) : [],
        [y, N] = s.useState(0);
    (s.useEffect(() => {
        if (g)
            return (
                f.h.subscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e),
                () => {
                    f.h.unsubscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e);
                }
            );
        function e(e) {
            e.subscription.id === n.id && N((e) => e + 1);
        }
    }, [n.id, g]),
        (0, p.Ay)(() => {
            function e() {
                return N((e) => e + 1);
            }
            return (
                f.h.subscribe("BILLING_USER_OFFER_REDEEMED", e),
                () => {
                    f.h.unsubscribe("BILLING_USER_OFFER_REDEEMED", e);
                }
            );
        }));
    let [j] = (0, R.YV)({
            subscriptionId: n.id,
            renewal: !0,
            analyticsLocations: S,
            analyticsLocation: d,
            fetchKey: y,
        }),
        [O] = (0, R.YV)({
            subscriptionId: n.id,
            renewal: !0,
            applyEntitlements: !0,
            analyticsLocations: S,
            analyticsLocation: d,
            userDiscountOfferId: T?.id,
            fetchKey: y,
        }),
        D = r?.invalid,
        P = (0, u.bG)([v.default], () => v.default.getCurrentUser()?.hasFreePremium()),
        L = o()(n.currentPeriodEnd),
        G = null != n.paymentSourceId,
        w = O?.total ?? 0,
        V =
            !G &&
            w > 0 &&
            (7 >= L.diff(o()(), "days") || n.status === eA.Dmq.PAST_DUE) &&
            !P &&
            !n.isPurchasedExternally,
        k = D && n.status === eA.Dmq.PAST_DUE && !P && !n.isPurchasedExternally,
        F = (0, U.l)(),
        W = !P && F,
        B = n?.status === eA.Dmq.PAST_DUE,
        z = B ? o()().diff(o()(n.currentPeriodStart), "days") : 0,
        H = null != A && A.isPremiumGroupPrimary(),
        Y = n.hasAnyPremiumGroup,
        [K] = (0, R.C8)({ subscriptionId: n.id, preventFetch: !(W || B) });
    return null == j || null == O
        ? (0, i.jsx)(E.y, {})
        : (null != n.renewalMutations &&
              ((n.renewalMutations.planId !== n.planId && !(0, C.m1)(n.renewalMutations.planId)) ||
                  n.hasExternalPlanChange) &&
              (t = (0, i.jsx)(eU, {
                  subscription: n,
                  renewalMutations: n.renewalMutations,
                  className: eM.Il,
                  analyticsLocation: d,
              })),
          (0, i.jsxs)(h.n, {
              label: es.intl.string((0, I.dU)(es.t["/gs+Pz"], eG.default.jttrNh)),
              description: es.intl.string(es.t.D8UpUo),
              children: [
                  V ? (0, i.jsx)(ew, {}) : null,
                  k ? (0, i.jsx)(eV, {}) : null,
                  W && null != K ? (0, i.jsx)(ek, { daysPastDue: z, subscription: n, openInvoiceId: K.id }) : null,
                  H && Y && (0, i.jsx)(eN, { subscription: n, analyticsLocations: S }),
                  t,
                  (0, i.jsxs)("div", {
                      children: [
                          (0, i.jsx)("div", {
                              className: _.length > 0 ? eM.HZ : eM.__invalid_singleSubscription,
                              children: (0, i.jsx)(eB, {
                                  subscription: n,
                                  analyticsLocation: d,
                                  paymentSource: r,
                                  busy: a,
                                  fromStandaloneBillingPage: c,
                                  showNoPaymentMethod: V,
                                  showInvalidPaymentMethod: k,
                                  fetchedCurrentInvoicePreview: j,
                                  fetchedRenewalInvoicePreview: O,
                                  fetchedOpenInvoice: K,
                                  isPremiumGroup: H,
                              }),
                          }),
                          _.map((e, t) =>
                              (0, i.jsxs)(
                                  "div",
                                  {
                                      className: eM.HZ,
                                      children: [
                                          (0, i.jsx)(m.D, {
                                              variant: "heading-sm/semibold",
                                              className: eM.dd,
                                              children: "Duplicate Subscriptions",
                                          }),
                                          (0, i.jsx)(eB, {
                                              subscription: e,
                                              analyticsLocation: d,
                                              paymentSource: r,
                                              busy: a,
                                              fromStandaloneBillingPage: c,
                                              showNoPaymentMethod: V,
                                              showInvalidPaymentMethod: k,
                                              fetchedCurrentInvoicePreview: null,
                                              fetchedRenewalInvoicePreview: null,
                                              fetchedOpenInvoice: null,
                                              isPremiumGroup: !1,
                                          }),
                                      ],
                                  },
                                  t,
                              ),
                          ),
                      ],
                  }),
              ],
          }));
}
