n.d(t, { Sb: () => eX, TC: () => ek, GG: () => eF, Hy: () => eB, Ay: () => ez });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(536637),
    o = n.n(a),
    u = n(855986),
    c = n(646514),
    d = n(695366),
    m = n(834730),
    g = n(534514),
    A = n(993077),
    E = n(289873),
    h = n(270003),
    f = n(452027),
    p = n(73153),
    S = n(964486),
    T = n(793574),
    x = n(688810),
    I = n(531260),
    _ = n(235986),
    b = n(769015),
    y = n(778705),
    N = n(832946),
    C = n(287809),
    v = n(129230),
    j = n(975571),
    O = n(927578),
    P = n(83617),
    D = n(543767),
    R = n(526292),
    L = n(155984),
    G = n(887257),
    M = n(131168),
    U = n(331322),
    V = n(805251),
    w = n(192308),
    k = n(43990),
    F = n(315629),
    B = n(158032),
    X = n(856383),
    z = n(427262),
    H = n(139665),
    Y = n(473702),
    W = n(59784),
    K = n(233317),
    q = n(622017),
    Z = n(113090),
    Q = n(778712),
    J = n(97808),
    $ = n(123292),
    ee = n(950305),
    et = n(854627),
    en = n(707328),
    ei = n(792996),
    el = n(443543);
function es(e) {
    let { user: t, isOwnUser: n, label: s, removeButton: a, isFaded: o } = e,
        { avatarSrc: u, eventHandlers: c } = (0, et.A)({ userId: t?.id, size: Q._3.SIZE_24 }),
        d = (0, z.$3)(t),
        [g, A] = l.useState(!1);
    return (0, i.jsxs)("div", {
        className: r()(el.kL, { [el.RE]: null != a }),
        onMouseEnter: () => A(!0),
        onMouseLeave: () => A(!1),
        children: [
            (0, i.jsxs)("div", {
                className: r()(el.TT, { [el.zj]: o }),
                children: [
                    (0, i.jsx)(J.eu, { className: el.my, src: u, "aria-label": d, size: Q._3.SIZE_24, ...c }),
                    (0, i.jsxs)(m.E, {
                        className: el.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: [d, !!n && ` (${ei.intl.string(ei.t.LuZzxn)})`],
                    }),
                    null != s &&
                        (0, i.jsxs)(m.E, {
                            className: el.Pf,
                            variant: "body-sm/medium",
                            color: "text-subtle",
                            children: [(0, i.jsx)("span", { className: el.me, children: "\xb7" }), s],
                        }),
                ],
            }),
            null != a &&
                g &&
                (0, i.jsx)("div", {
                    className: el.dM,
                    children: (0, i.jsx)($.Q, {
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        text: a.label,
                        onClick: a.onRemove,
                    }),
                }),
        ],
    });
}
function er(e) {
    let { user: t, isOwnUser: n } = e;
    return (0, i.jsx)(es, { user: t, isOwnUser: n, label: ei.intl.string(en.default.vc2xys) });
}
function ea(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(es, {
        user: t,
        label: ei.intl.string(en.default.mnt50A),
        removeButton: { onRemove: n, label: ei.intl.string(ei.t.N86XcP) },
    });
}
function eo(e) {
    let { user: t, isOwnUser: n } = e;
    return (0, i.jsx)(es, { user: t, isOwnUser: n, label: ei.intl.string(en.default.mnt50A) });
}
function eu(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(es, {
        user: t,
        label: ei.intl.string(en.default["1RH5t9"]),
        isFaded: !0,
        removeButton: { onRemove: n, label: ei.intl.string(en.default["2blqtw"]) },
    });
}
function ec(e) {
    let { onInvite: t, canInvite: n } = e,
        [s, a] = l.useState(!1);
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
                        children: (0, i.jsx)(ee.UserIcon, { size: "xxs", color: c.A.colors.ICON_SUBTLE }),
                    }),
                    (0, i.jsx)(m.E, {
                        className: el.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: ei.intl.string(en.default["/x7DVG"]),
                    }),
                ],
            }),
            s &&
                n &&
                (0, i.jsx)("div", {
                    className: el.dM,
                    children: (0, i.jsx)($.Q, {
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        text: ei.intl.string(en.default.O15JWp),
                        onClick: t,
                    }),
                }),
        ],
    });
}
var ed = n(682901),
    em = n(88001),
    eg = n(652215),
    eA = n(483769),
    eE = n(285613);
function eh() {
    return (0, i.jsx)(U.B, {
        direction: "horizontal",
        align: "center",
        justify: "space-between",
        gap: 10,
        padding: { top: 12, bottom: 12 },
        className: eE.wx,
        children: (0, i.jsxs)(U.B, {
            direction: "horizontal",
            align: "center",
            gap: 10,
            children: [
                (0, i.jsx)(g.D, { variant: "nitro-xs", children: (0, em.DP)() }),
                (0, i.jsx)(V.E, { type: "beta", variant: "expressive" }),
            ],
        }),
    });
}
function ef(e) {
    let { title: t, description: n, button: l } = e;
    return (0, i.jsxs)("div", {
        className: eE.bh,
        children: [
            (0, i.jsxs)(U.B, {
                direction: "vertical",
                gap: 8,
                className: eE.iQ,
                children: [
                    (0, i.jsx)(g.D, { variant: "heading-xl/semibold", children: t }),
                    (0, i.jsx)(m.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                ],
            }),
            (0, i.jsx)("div", { className: eE.UD, children: l }),
        ],
    });
}
function ep(e) {
    let { premiumGroupSubscriptionId: t, currentUser: l } = e;
    return (0, i.jsx)(k.$, {
        variant: "secondary",
        text: ei.intl.string(en.default.NCu2JD),
        onClick: function () {
            (0, w.mM)(async () => {
                let { default: e } = await n.e(392796).then(n.bind(n, 205463));
                return (n) => (0, i.jsx)(e, { ...n, premiumGroupSubscriptionId: t, currentUser: l });
            });
        },
    });
}
function eS(e) {
    let { currentUser: t } = e,
        { premiumGroupMembership: n, isLoading: l } = (0, Z.A)(),
        { premiumGroupMembers: s, isLoading: r } = (0, q.A)(n?.subscriptionId ?? null);
    if (r || null == s || l || null == n) return (0, i.jsx)(E.y, {});
    let a = n.subscriptionId,
        o = n.currentPeriodEnd,
        { primary: u, members: c } = s,
        { title: d, description: m } = (function () {
            if (null == n) return { title: "", description: "" };
            switch (n.subscriptionStatus) {
                case eg.Dmq.CANCELED:
                    return {
                        title: ei.intl.string(en.default.mCwdPj),
                        description: ei.intl.format(en.default.wH9NYG, { endDate: o }),
                    };
                case eg.Dmq.PAUSED:
                    return {
                        title: ei.intl.string(en.default.IDyd1e),
                        description: ei.intl.format(en.default["8MfYhr"], {
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
                case eg.Dmq.PAST_DUE:
                case eg.Dmq.ACCOUNT_HOLD:
                case eg.Dmq.BILLING_RETRY:
                    return {
                        title: ei.intl.string(en.default.Duq8zp),
                        description: ei.intl.format(en.default["MHn/D6"], {
                            endDate: o,
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                    };
                default:
                    return {
                        title: ei.intl.formatToPlainString(en.default.xiUjMF, {
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                        description: ei.intl.format(en.default["2HEyqG"], {
                            primaryName: (0, z.$3)(u),
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(F.h, {
        className: eE.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(eh, {}),
            (0, i.jsxs)("div", {
                className: eE.wS,
                children: [
                    (0, i.jsx)(ef, {
                        title: d,
                        description: m,
                        button: (0, i.jsx)(ep, { premiumGroupSubscriptionId: a, currentUser: t }),
                    }),
                    (0, i.jsxs)(U.B, {
                        direction: "vertical",
                        padding: { left: 32, bottom: 12 },
                        gap: 0,
                        children: [
                            (0, i.jsx)(g.D, {
                                variant: "heading-xs/medium",
                                color: "text-strong",
                                className: eE.Or,
                                children: ei.intl.string(en.default["oqw/KW"]),
                            }),
                            (0, i.jsx)(er, { user: u, isOwnUser: !1 }),
                            c.map((e) => (0, i.jsx)(eo, { user: e, isOwnUser: e.id === t?.id }, e.id)),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function eT(e) {
    let {
        premiumGroupMembers: t,
        isLoadingPremiumGroupMembers: n,
        canInvite: l,
        onInvite: s,
        onRemoveMember: r,
        onRemoveInvitedUser: a,
        numTotalSeats: o,
        numUsedSeats: u,
        numAvailableInvites: c,
    } = e;
    if (n || null == t) return (0, i.jsx)(E.y, {});
    let { primary: d, members: A, invitedUsers: h } = t;
    return (0, i.jsxs)(U.B, {
        direction: "vertical",
        padding: { left: 32, bottom: 12 },
        gap: 0,
        children: [
            (0, i.jsxs)(U.B, {
                direction: "vertical",
                gap: 4,
                padding: { top: 12, left: 4, right: 4, bottom: 10 },
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-xs/medium",
                        color: "text-strong",
                        children: ei.intl.string(en.default["oqw/KW"]),
                    }),
                    (0, i.jsx)(m.E, {
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        children: ei.intl.format(en.default["/a/UoP"], { usedSeats: u, totalSeats: o }),
                    }),
                ],
            }),
            (0, i.jsx)(er, { user: d, isOwnUser: !0 }),
            A.map((e) => (0, i.jsx)(ea, { user: e, onRemove: () => r(e) }, e.id)),
            h.map((e) => (0, i.jsx)(eu, { user: e, onRemove: () => a(e) }, e.id)),
            Array.from({ length: c }).map((e, t) =>
                (0, i.jsx)(ec, { onInvite: s, canInvite: l }, `seat-available-${t}`),
            ),
        ],
    });
}
function ex(e) {
    let { subscription: t, analyticsLocations: n, disabled: s = !1 } = e,
        [r, a] = l.useState(!1),
        o = l.useCallback(async () => {
            a(!0);
            try {
                await (0, B.Ir)(t, n);
            } catch (e) {
                X.A.captureException(e, { extra: { subscriptionId: t.id } });
            } finally {
                a(!1);
            }
        }, [t, n]);
    return (0, i.jsx)(k.$, {
        variant: "expressive",
        size: "md",
        text: ei.intl.string(en.default.EFTJMQ),
        onClick: o,
        loading: r,
        disabled: s,
    });
}
function eI(e) {
    let { canInvite: t, onInvite: n } = e;
    return (0, i.jsx)(k.$, {
        variant: "primary",
        size: "md",
        fullWidth: !0,
        text: ei.intl.string(en.default.Tcmclj),
        onClick: n,
        disabled: !t,
    });
}
function e_(e) {
    let {
            subscription: t,
            analyticsLocations: s,
            isContinuationEnabled: r,
            churnUserDiscountOffer: a,
            disabled: o,
        } = e,
        u = l.useCallback(() => {
            (0, w.mM)(async () => {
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
                return (n) => (0, i.jsx)(e, { ...n, premiumSubscription: t, analyticsLocations: s });
            });
        }, [t, s]),
        c =
            r && a?.discountId === ed.Ki
                ? ei.intl.formatToPlainString(eA.default.JsnZTi, { percent: a.discount.amount })
                : ei.intl.string(en.default.oO0EYw);
    return (0, i.jsx)(k.$, { variant: "secondary", size: "md", fullWidth: !0, text: c, onClick: u, disabled: o });
}
function eb(e) {
    let { subscription: t, analyticsLocations: s, churnUserDiscountOffer: r } = e,
        a = l.useCallback(() => {
            (0, w.mM)(async () => {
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
                        analyticsLocations: s,
                        initialStep: Y.g.CONFIRM_DISCOUNT,
                    });
            });
        }, [t, s]);
    return (0, i.jsx)(k.$, {
        variant: "secondary",
        size: "md",
        fullWidth: !0,
        text: ei.intl.formatToPlainString(eA.default["eZa6K/"], { percent: r.discount.amount }),
        onClick: a,
    });
}
function ey(e) {
    let { subscription: t, analyticsLocations: s } = e,
        { premiumGroupMembers: r, isLoading: a } = (0, q.A)(t.id),
        {
            numAvailableInvites: o,
            numTotalSeats: c,
            numUsedSeats: d,
        } = (0, u.cf)([K.A], () => ({
            numAvailableInvites: K.A.getNumAvailableInvites(),
            numTotalSeats: K.A.getNumTotalSeats(),
            numUsedSeats: K.A.getNumUsedSeats(),
        })),
        { status: m } = t,
        g = (0, H.G)({ location: "PremiumGroupSubscriptionManageCard" }),
        { churnUserDiscountOffer: A } = (0, R.g5)(!g),
        E = A?.isApplied() === !0,
        h = (0, O.ki)(t),
        f = m === eg.Dmq.ACTIVE && null != t.renewalMutations,
        p = g && E && (h || f);
    function S() {
        (v.default.track(eg.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_INVITE_CLICKED, { subscription_id: t.id }),
            (0, w.mM)(async () => {
                let { default: e } = await Promise.all([n.e(614866), n.e(634508), n.e(490010), n.e(967884)]).then(
                    n.bind(n, 307399),
                );
                return (n) => (0, i.jsx)(e, { ...n, subscription: t });
            }));
    }
    let T = l.useMemo(() => !em.BE.includes(t.status) && o > 0, [t.status, o]),
        { title: x, description: I } = (function () {
            if (p)
                return {
                    title: ei.intl.string(en.default.KME8Q6),
                    description: ei.intl.format(eA.default.sv43VQ, {
                        endDate: t.currentPeriodEnd,
                        premiumGroupProductName: (0, em.DP)(),
                    }),
                };
            switch (m) {
                case eg.Dmq.CANCELED:
                    return {
                        title: ei.intl.string(en.default.KME8Q6),
                        description: ei.intl.format(en.default["1sNA+Y"], {
                            endDate: t.currentPeriodEnd,
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                    };
                case eg.Dmq.PAUSED:
                    return {
                        title: ei.intl.string(en.default["4flKoC"]),
                        description: ei.intl.format(en.default["Q++BmO"], { premiumGroupProductName: (0, em.DP)() }),
                    };
                case eg.Dmq.PAST_DUE:
                case eg.Dmq.ACCOUNT_HOLD:
                case eg.Dmq.BILLING_RETRY:
                    return {
                        title: ei.intl.string(en.default.cfeFEt),
                        description: ei.intl.format(en.default["5+LPUW"], {
                            endDate: t.currentPeriodEnd,
                            helpCenterLink: em.TE,
                        }),
                    };
                default:
                    return {
                        title: ei.intl.formatToPlainString(en.default.NRCfnQ, {
                            premiumGroupProductName: (0, em.DP)(),
                        }),
                        description: ei.intl.format(en.default.lvnrnb, {
                            totalSeats: 5,
                            premiumGroupProductName: (0, em.DP)(),
                            helpCenterLink: em.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(F.h, {
        className: eE.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(eh, {}),
            (0, i.jsxs)("div", {
                className: eE.wS,
                children: [
                    (0, i.jsx)(ef, {
                        title: x,
                        description: I,
                        button: (function () {
                            if (h && !g) return (0, i.jsx)(ex, { subscription: t, analyticsLocations: s });
                            if (p) return (0, i.jsx)(ex, { subscription: t, analyticsLocations: s, disabled: !0 });
                            let e = h && A?.discountId === ed.Ki;
                            return (0, i.jsxs)(U.B, {
                                direction: "vertical",
                                gap: 12,
                                children: [
                                    (0, i.jsx)(eI, { canInvite: T, onInvite: S }),
                                    e
                                        ? (0, i.jsx)(eb, {
                                              subscription: t,
                                              analyticsLocations: s,
                                              churnUserDiscountOffer: A,
                                          })
                                        : (0, i.jsx)(e_, {
                                              subscription: t,
                                              analyticsLocations: s,
                                              isContinuationEnabled: g,
                                              churnUserDiscountOffer: A,
                                              disabled: h,
                                          }),
                                ],
                            });
                        })(),
                    }),
                    (0, i.jsx)(eT, {
                        premiumGroupMembers: r,
                        isLoadingPremiumGroupMembers: a,
                        canInvite: T,
                        onInvite: S,
                        onRemoveMember: function (e) {
                            (v.default.track(eg.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_REMOVE_MEMBER_CLICKED, {
                                subscription_id: t.id,
                                member_user_id: e.id,
                            }),
                                (0, w.mM)(async () => {
                                    let { default: l } = await n.e(521305).then(n.bind(n, 391040));
                                    return (n) => (0, i.jsx)(l, { ...n, subscriptionId: t.id, member: e });
                                }));
                        },
                        onRemoveInvitedUser: function (e) {
                            v.default.track(eg.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_CANCEL_INVITE_CLICKED, {
                                subscription_id: t.id,
                                invited_user_id: e.id,
                            });
                            let l = W.A.getInviteByUserId(e.id)?.invite;
                            (0, w.mM)(async () => {
                                let { default: s } = await n.e(815554).then(n.bind(n, 115225));
                                return (n) =>
                                    (0, i.jsx)(s, {
                                        ...n,
                                        subscriptionId: t.id,
                                        invitedUser: e,
                                        subscriptionGroupMemberId: l?.id,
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
var eN = n(615029),
    eC = n(947418),
    ev = n(687944),
    ej = n(972710),
    eO = n(358787),
    eP = n(621031),
    eD = n(28863),
    eR = n(109681);
function eL(e) {
    let { subscription: t, renewalMutations: l, className: s, analyticsLocation: a } = e,
        o = (0, I.A)(),
        { analyticsLocations: u } = (0, x.Ay)(),
        c = (0, O.Zb)(t.planId),
        m = (0, H.G)({ location: "SubscriptionRenewalMutationNotice", autoTrackExposure: c }),
        g = t.currentPeriodEnd;
    return (
        o.fractionalState === ed.xc.FP_SUB_PAUSED && (g = o.endsAt.toDate()),
        (0, i.jsxs)("div", {
            className: r()(eR.zr, s),
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: "currentColor",
                    className: eR.G,
                }),
                (0, i.jsx)("div", {
                    className: eR.Qq,
                    children: ei.intl.format(ei.t.ar1cPl, {
                        planName: t.hasExternalPlanChange ? (0, O.OU)(l) : O.Ay.getDisplayName(l.planId),
                        date: g,
                    }),
                }),
                t.isPurchasedExternally
                    ? null
                    : (0, i.jsx)(eD.Anchor, {
                          onClick: (e) => {
                              (e.preventDefault(),
                                  c && m
                                      ? (0, w.mM)(async () => {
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
                                                    initialStep: Y.g.CONFIRM,
                                                });
                                        })
                                      : (0, w.mM)(async () => {
                                            let { default: e } = await n.e(865975).then(n.bind(n, 702698));
                                            return (n) =>
                                                (0, i.jsx)(e, {
                                                    ...n,
                                                    subscription: t,
                                                    renewalMutations: l,
                                                    analyticsLocation: a,
                                                });
                                        }));
                          },
                          className: eR.Lu,
                          children: ei.intl.string(ei.t["ETE/oC"]),
                      }),
            ],
        })
    );
}
var eG = n(72536);
function eM() {
    return (
        l.useEffect(() => {
            v.default.track(eg.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_missing_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eG.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eG.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(m.E, { className: eG.Cy, variant: "body-sm/normal", children: ei.intl.string(ei.t.xFHEMa) }),
            ],
        })
    );
}
function eU() {
    return (
        l.useEffect(() => {
            v.default.track(eg.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eG.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eG.Sh,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eG.Cy,
                    variant: "body-sm/normal",
                    children: ei.intl.string(ei.t["j+nuQZ"]),
                }),
            ],
        })
    );
}
function eV(e) {
    let { daysPastDue: t, subscription: n, openInvoiceId: s } = e,
        { analyticsLocations: r } = (0, x.Ay)(T.A.PAST_DUE_ONE_TIME_PAYMENT_METHOD_BANNER);
    return (
        l.useEffect(() => {
            v.default.track(eg.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eG.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eG.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eG.Cy,
                    variant: "body-sm/normal",
                    children: ei.intl.format(ei.t["0nbf/G"], {
                        daysPastDue: t,
                        paymentModalRedirect: () => {
                            (0, y.A)({ initialPlanId: n.planIdFromItems, openInvoiceId: s, analyticsLocations: r });
                        },
                    }),
                }),
            ],
        })
    );
}
function ew(e) {
    let { subscription: t, renewalInvoicePreview: n, openInvoice: l, className: s, fractionalPremiumInfo: a } = e;
    return (0, i.jsxs)("div", {
        className: r()(eG.KF, s),
        children: [
            (0, i.jsx)(g.D, {
                variant: "heading-sm/semibold",
                className: eG.QL,
                children: ei.intl.string(ei.t.KXQjfc),
            }),
            (0, i.jsx)("div", { children: O.Ay.getBillingInformationString(t, n, l, !1, a) }),
        ],
    });
}
function ek() {
    let e = (0, u.bG)([C.default], () => C.default.getCurrentUser()),
        t = null != e && e.isPremiumGroupMember();
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(g.D, {
                variant: "heading-lg/semibold",
                className: eG.Gf,
                children: ei.intl.string(ei.t["/gs+Pz"]),
            }),
            (0, i.jsx)("p", { className: eG.yV, children: ei.intl.string(ei.t.D8UpUo) }),
            !t &&
                (0, i.jsx)(A.Z, {
                    className: eG.wb,
                    type: A.Z.Types.CUSTOM,
                    children: (0, i.jsxs)(_.A, {
                        align: _.A.Align.CENTER,
                        children: [
                            (0, i.jsx)(b.A, { game: null, size: b.M.SMALL, className: eG.pV }),
                            (0, i.jsx)("span", { className: eG.O, children: ei.intl.string(ei.t.xCRgr1) }),
                        ],
                    }),
                }),
            t && (0, i.jsx)(eS, { currentUser: e }),
        ],
    });
}
function eF(e) {
    let t,
        {
            subscription: n,
            analyticsLocation: l,
            paymentSource: s,
            busy: a,
            fromStandaloneBillingPage: o,
            showInvalidPaymentMethod: u,
            showNoPaymentMethod: c,
            fetchedCurrentInvoicePreview: d,
            fetchedRenewalInvoicePreview: m,
            fetchedOpenInvoice: g,
            isPremiumGroup: A,
        } = e,
        { analyticsLocations: p } = (0, x.Ay)(T.A.SUBSCRIPTION_DETAILS),
        S = null != d ? {} : { subscriptionId: n.id, renewal: !0, analyticsLocations: p, analyticsLocation: l },
        [_] = (0, D.YV)(S);
    _ = d ?? _;
    let b =
            null != m
                ? {}
                : {
                      subscriptionId: n.id,
                      renewal: !0,
                      applyEntitlements: !0,
                      analyticsLocations: p,
                      analyticsLocation: l,
                  },
        [y] = (0, D.YV)(b);
    y = m ?? y;
    let N = (0, I.A)(),
        C = (0, M.p)(),
        { discountInfo: v } = (0, G.k)(),
        j = O.Ay.isBaseSubscriptionCanceled(n),
        L = (0, eC.v)(n, s);
    if (null == _ || null == y) return (0, i.jsx)(E.y, {});
    let U = L ? (0, R.Bv)(y) : null,
        V = null != U || (null != v && null != v.discountId && ed.i_.includes(v.discountId)),
        w = !j && null != v && v.discountId === ed.sC,
        k = L && ((j && null != C) || (!j && V));
    return (
        (t =
            w && null != v
                ? (0, i.jsx)(eN.A, {
                      subscription: n,
                      invoicePreview: y,
                      paymentSource: s,
                      discountInfo: v,
                      isLoading: a,
                      analyticsLocation: l,
                  })
                : k
                  ? (0, i.jsx)(ev.A, {
                        subscription: n,
                        invoicePreview: y,
                        paymentSource: s,
                        discountOffer: C,
                        renewalChurnDiscountInfo: U,
                        discountInfo: v,
                        isLoading: a,
                        analyticsLocation: l,
                    })
                  : (0, i.jsx)(eO.Ay, {
                        subscription: n,
                        currentInvoicePreview: _,
                        renewalInvoicePreview: y,
                        paymentSource: s,
                        busy: a,
                        analyticsLocation: l,
                    })),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: eG.fj,
                    children: [
                        !A && t,
                        (0, i.jsx)(ej.C, {
                            subscription: n,
                            renewalInvoicePreview: _,
                            fromStandaloneBillingPage: o,
                            fractionalPremiumInfo: N,
                            analyticsLocation: l,
                        }),
                    ],
                }),
                (0, i.jsx)("div", {
                    children: (0, i.jsx)(h.n, {
                        label: ei.intl.string(ei.t.Sb6wI1),
                        children: (0, i.jsxs)("div", {
                            className: eG.zH,
                            children: [
                                (0, i.jsx)(ew, {
                                    subscription: n,
                                    renewalInvoicePreview: y,
                                    className: eG.g4,
                                    fractionalPremiumInfo: N,
                                    openInvoice: g,
                                }),
                                (0, i.jsx)("div", {
                                    className: r()(eG.g4, { [eG.sE]: u }),
                                    children: (0, i.jsx)(f.D, {
                                        label:
                                            n.isPurchasedExternally && null != n.paymentGateway
                                                ? ei.intl.formatToPlainString(ei.t["rTk9v/"], {
                                                      paymentGatewayName: eg.qmC[n.paymentGateway],
                                                  })
                                                : ei.intl.string(ei.t.iRzXKd),
                                        children: (0, i.jsx)(eP.A, {
                                            subscription: n,
                                            onPaymentSourceAdded: P.c_,
                                            highlightAddPaymentMethodButton: c || u,
                                            analyticsLocation: l,
                                            currentInvoicePreview: _,
                                            openInvoice: g,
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
let eB = new Set([eg.Dmq.ACTIVE, eg.Dmq.PAST_DUE, eg.Dmq.CANCELED, eg.Dmq.PAUSE_PENDING, eg.Dmq.PAUSED]);
function eX() {
    return (
        l.useEffect(() => {
            v.default.track(eg.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_duplicate_subscriptions" });
        }, []),
        (0, i.jsxs)("div", {
            className: eG.oU,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eG.dk,
                    variant: "body-sm/normal",
                    children: ei.intl.format(ei.t["6eXiiC"], { helpCenterLink: j.A.getArticleURL(eg.MVz.NITRO) }),
                }),
            ],
        })
    );
}
function ez(e) {
    let t,
        {
            subscription: n,
            subscriptions: s,
            paymentSource: r,
            busy: a,
            fromStandaloneBillingPage: c = !0,
            analyticsLocation: d,
            shouldRefetchInvoicesOnSubscriptionUpdate: m,
        } = e;
    null != s && null != s[0] && (n = s[0]);
    let A = (0, u.bG)([C.default], () => C.default.getCurrentUser()),
        { analyticsLocations: f } = (0, x.Ay)(T.A.SUBSCRIPTION_DETAILS),
        I = (0, M.p)(),
        _ = null != s ? s.slice(1) : [],
        [b, y] = l.useState(0);
    (l.useEffect(() => {
        if (m)
            return (
                p.h.subscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e),
                () => {
                    p.h.unsubscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e);
                }
            );
        function e(e) {
            e.subscription.id === n.id && y((e) => e + 1);
        }
    }, [n.id, m]),
        (0, S.Ay)(() => {
            function e() {
                return y((e) => e + 1);
            }
            return (
                p.h.subscribe("BILLING_USER_OFFER_REDEEMED", e),
                () => {
                    p.h.unsubscribe("BILLING_USER_OFFER_REDEEMED", e);
                }
            );
        }));
    let [v] = (0, D.YV)({
            subscriptionId: n.id,
            renewal: !0,
            analyticsLocations: f,
            analyticsLocation: d,
            fetchKey: b,
        }),
        [j] = (0, D.YV)({
            subscriptionId: n.id,
            renewal: !0,
            applyEntitlements: !0,
            analyticsLocations: f,
            analyticsLocation: d,
            userDiscountOfferId: I?.id,
            fetchKey: b,
        }),
        O = r?.invalid,
        P = (0, u.bG)([C.default], () => C.default.getCurrentUser()?.hasFreePremium()),
        R = o()(n.currentPeriodEnd),
        G = null != n.paymentSourceId,
        U = j?.total ?? 0,
        V =
            !G &&
            U > 0 &&
            (7 >= R.diff(o()(), "days") || n.status === eg.Dmq.PAST_DUE) &&
            !P &&
            !n.isPurchasedExternally,
        w = O && n.status === eg.Dmq.PAST_DUE && !P && !n.isPurchasedExternally,
        k = (0, L.l)(),
        F = !P && k,
        B = n?.status === eg.Dmq.PAST_DUE,
        X = B ? o()().diff(o()(n.currentPeriodStart), "days") : 0,
        z = null != A && A.isPremiumGroupPrimary(),
        H = n.hasAnyPremiumGroup,
        [Y] = (0, D.C8)({ subscriptionId: n.id, preventFetch: !(F || B) });
    return null == v || null == j
        ? (0, i.jsx)(E.y, {})
        : (null != n.renewalMutations &&
              ((n.renewalMutations.planId !== n.planId && !(0, N.m1)(n.renewalMutations.planId)) ||
                  n.hasExternalPlanChange) &&
              (t = (0, i.jsx)(eL, {
                  subscription: n,
                  renewalMutations: n.renewalMutations,
                  className: eG.Il,
                  analyticsLocation: d,
              })),
          (0, i.jsxs)(h.n, {
              label: ei.intl.string(ei.t["/gs+Pz"]),
              description: ei.intl.string(ei.t.D8UpUo),
              children: [
                  V ? (0, i.jsx)(eM, {}) : null,
                  w ? (0, i.jsx)(eU, {}) : null,
                  F && null != Y ? (0, i.jsx)(eV, { daysPastDue: X, subscription: n, openInvoiceId: Y.id }) : null,
                  z && H && (0, i.jsx)(ey, { subscription: n, analyticsLocations: f }),
                  t,
                  (0, i.jsxs)("div", {
                      children: [
                          (0, i.jsx)("div", {
                              className: _.length > 0 ? eG.HZ : eG.__invalid_singleSubscription,
                              children: (0, i.jsx)(eF, {
                                  subscription: n,
                                  analyticsLocation: d,
                                  paymentSource: r,
                                  busy: a,
                                  fromStandaloneBillingPage: c,
                                  showNoPaymentMethod: V,
                                  showInvalidPaymentMethod: w,
                                  fetchedCurrentInvoicePreview: v,
                                  fetchedRenewalInvoicePreview: j,
                                  fetchedOpenInvoice: Y,
                                  isPremiumGroup: z,
                              }),
                          }),
                          _.map((e, t) =>
                              (0, i.jsxs)(
                                  "div",
                                  {
                                      className: eG.HZ,
                                      children: [
                                          (0, i.jsx)(g.D, {
                                              variant: "heading-sm/semibold",
                                              className: eG.dd,
                                              children: "Duplicate Subscriptions",
                                          }),
                                          (0, i.jsx)(eF, {
                                              subscription: e,
                                              analyticsLocation: d,
                                              paymentSource: r,
                                              busy: a,
                                              fromStandaloneBillingPage: c,
                                              showNoPaymentMethod: V,
                                              showInvalidPaymentMethod: w,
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
