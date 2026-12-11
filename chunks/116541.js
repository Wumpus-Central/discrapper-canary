n.d(t, { Sb: () => eH, TC: () => eB, GG: () => eX, Hy: () => ez, Ay: () => eY });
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
    _ = n(143133),
    b = n(235986),
    y = n(769015),
    N = n(778705),
    C = n(832946),
    v = n(287809),
    j = n(129230),
    O = n(975571),
    P = n(927578),
    D = n(83617),
    R = n(543767),
    L = n(526292),
    G = n(155984),
    M = n(887257),
    U = n(131168),
    V = n(331322),
    w = n(805251),
    k = n(192308),
    F = n(43990),
    B = n(315629),
    X = n(158032),
    z = n(856383),
    H = n(427262),
    Y = n(139665),
    W = n(473702),
    K = n(59784),
    q = n(233317),
    Z = n(622017),
    Q = n(113090),
    J = n(778712),
    $ = n(97808),
    ee = n(123292),
    et = n(950305),
    en = n(854627),
    ei = n(707328),
    el = n(146587),
    es = n(443543);
function er(e) {
    let { user: t, isOwnUser: n, label: s, removeButton: a, isFaded: o } = e,
        { avatarSrc: u, eventHandlers: c } = (0, en.A)({ userId: t?.id, size: J._3.SIZE_24 }),
        d = (0, H.$3)(t),
        [g, A] = l.useState(!1);
    return (0, i.jsxs)("div", {
        className: r()(es.kL, { [es.RE]: null != a }),
        onMouseEnter: () => A(!0),
        onMouseLeave: () => A(!1),
        children: [
            (0, i.jsxs)("div", {
                className: r()(es.TT, { [es.zj]: o }),
                children: [
                    (0, i.jsx)($.eu, { className: es.my, src: u, "aria-label": d, size: J._3.SIZE_24, ...c }),
                    (0, i.jsxs)(m.E, {
                        className: es.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: [d, !!n && ` (${el.intl.string(el.t.LuZzxn)})`],
                    }),
                    null != s &&
                        (0, i.jsxs)(m.E, {
                            className: es.Pf,
                            variant: "body-sm/medium",
                            color: "text-subtle",
                            children: [(0, i.jsx)("span", { className: es.me, children: "\xb7" }), s],
                        }),
                ],
            }),
            null != a &&
                g &&
                (0, i.jsx)("div", {
                    className: es.dM,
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
    return (0, i.jsx)(er, { user: t, isOwnUser: n, label: el.intl.string(ei.default.vc2xys) });
}
function eo(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(er, {
        user: t,
        label: el.intl.string(ei.default.mnt50A),
        removeButton: { onRemove: n, label: el.intl.string(el.t.N86XcP) },
    });
}
function eu(e) {
    let { user: t, isOwnUser: n } = e;
    return (0, i.jsx)(er, { user: t, isOwnUser: n, label: el.intl.string(ei.default.mnt50A) });
}
function ec(e) {
    let { user: t, onRemove: n } = e;
    return (0, i.jsx)(er, {
        user: t,
        label: el.intl.string(ei.default["1RH5t9"]),
        isFaded: !0,
        removeButton: { onRemove: n, label: el.intl.string(ei.default["2blqtw"]) },
    });
}
function ed(e) {
    let { onInvite: t, canInvite: n } = e,
        [s, a] = l.useState(!1);
    return (0, i.jsxs)("div", {
        className: r()(es.kL, { [es.RE]: n }),
        onMouseEnter: () => a(!0),
        onMouseLeave: () => a(!1),
        children: [
            (0, i.jsxs)("div", {
                className: es.TT,
                children: [
                    (0, i.jsx)("div", {
                        className: r()(es.vG, es.my),
                        children: (0, i.jsx)(et.UserIcon, { size: "xxs", color: c.A.colors.ICON_SUBTLE }),
                    }),
                    (0, i.jsx)(m.E, {
                        className: es.Xh,
                        variant: "body-sm/medium",
                        color: "text-strong",
                        children: el.intl.string(ei.default["/x7DVG"]),
                    }),
                ],
            }),
            s &&
                n &&
                (0, i.jsx)("div", {
                    className: es.dM,
                    children: (0, i.jsx)(ee.Q, {
                        textVariant: "body-sm/medium",
                        variant: "secondary",
                        text: el.intl.string(ei.default.O15JWp),
                        onClick: t,
                    }),
                }),
        ],
    });
}
var em = n(682901),
    eg = n(88001),
    eA = n(652215),
    eE = n(483769),
    eh = n(285613);
function ef() {
    return (0, i.jsx)(V.B, {
        direction: "horizontal",
        align: "center",
        justify: "space-between",
        gap: 10,
        padding: { top: 12, bottom: 12 },
        className: eh.wx,
        children: (0, i.jsxs)(V.B, {
            direction: "horizontal",
            align: "center",
            gap: 10,
            children: [
                (0, i.jsx)(g.D, { variant: "nitro-xs", children: (0, eg.DP)() }),
                (0, i.jsx)(w.E, { type: "beta", variant: "expressive" }),
            ],
        }),
    });
}
function ep(e) {
    let { title: t, description: n, button: l } = e;
    return (0, i.jsxs)("div", {
        className: eh.bh,
        children: [
            (0, i.jsxs)(V.B, {
                direction: "vertical",
                gap: 8,
                className: eh.iQ,
                children: [
                    (0, i.jsx)(g.D, { variant: "heading-xl/semibold", children: t }),
                    (0, i.jsx)(m.E, { variant: "body-sm/medium", color: "text-muted", children: n }),
                ],
            }),
            (0, i.jsx)("div", { className: eh.UD, children: l }),
        ],
    });
}
function eS(e) {
    let { premiumGroupSubscriptionId: t, currentUser: l } = e;
    return (0, i.jsx)(F.$, {
        variant: "secondary",
        text: el.intl.string(ei.default.NCu2JD),
        onClick: function () {
            (0, k.mM)(async () => {
                let { default: e } = await n.e(392796).then(n.bind(n, 205463));
                return (n) => (0, i.jsx)(e, { ...n, premiumGroupSubscriptionId: t, currentUser: l });
            });
        },
    });
}
function eT(e) {
    let { currentUser: t } = e,
        { premiumGroupMembership: n, isLoading: l } = (0, Q.A)(),
        { premiumGroupMembers: s, isLoading: r } = (0, Z.A)(n?.subscriptionId ?? null);
    if (r || null == s || l || null == n) return (0, i.jsx)(E.y, {});
    let a = n.subscriptionId,
        o = n.currentPeriodEnd,
        { primary: u, members: c } = s,
        { title: d, description: m } = (function () {
            if (null == n) return { title: "", description: "" };
            switch (n.subscriptionStatus) {
                case eA.Dmq.CANCELED:
                    return {
                        title: el.intl.string(ei.default.mCwdPj),
                        description: el.intl.format(ei.default.wH9NYG, { endDate: o }),
                    };
                case eA.Dmq.PAUSED:
                    return {
                        title: el.intl.string(ei.default.IDyd1e),
                        description: el.intl.format(ei.default["8MfYhr"], {
                            premiumGroupProductName: (0, eg.DP)(),
                            helpCenterLink: eg.TE,
                        }),
                    };
                case eA.Dmq.PAST_DUE:
                case eA.Dmq.ACCOUNT_HOLD:
                case eA.Dmq.BILLING_RETRY:
                    return {
                        title: el.intl.string(ei.default.Duq8zp),
                        description: el.intl.format(ei.default["MHn/D6"], {
                            endDate: o,
                            premiumGroupProductName: (0, eg.DP)(),
                        }),
                    };
                default:
                    return {
                        title: el.intl.formatToPlainString(ei.default.xiUjMF, {
                            premiumGroupProductName: (0, eg.DP)(),
                        }),
                        description: el.intl.format(ei.default["2HEyqG"], {
                            primaryName: (0, H.$3)(u),
                            premiumGroupProductName: (0, eg.DP)(),
                            helpCenterLink: eg.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(B.h, {
        className: eh.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(ef, {}),
            (0, i.jsxs)("div", {
                className: eh.wS,
                children: [
                    (0, i.jsx)(ep, {
                        title: d,
                        description: m,
                        button: (0, i.jsx)(eS, { premiumGroupSubscriptionId: a, currentUser: t }),
                    }),
                    (0, i.jsxs)(V.B, {
                        direction: "vertical",
                        padding: { left: 32, bottom: 12 },
                        gap: 0,
                        children: [
                            (0, i.jsx)(g.D, {
                                variant: "heading-xs/medium",
                                color: "text-strong",
                                className: eh.Or,
                                children: el.intl.string(ei.default["oqw/KW"]),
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
    return (0, i.jsxs)(V.B, {
        direction: "vertical",
        padding: { left: 32, bottom: 12 },
        gap: 0,
        children: [
            (0, i.jsxs)(V.B, {
                direction: "vertical",
                gap: 4,
                padding: { top: 12, left: 4, right: 4, bottom: 10 },
                children: [
                    (0, i.jsx)(g.D, {
                        variant: "heading-xs/medium",
                        color: "text-strong",
                        children: el.intl.string(ei.default["oqw/KW"]),
                    }),
                    (0, i.jsx)(m.E, {
                        variant: "body-xs/medium",
                        color: "text-subtle",
                        children: el.intl.format(ei.default["/a/UoP"], { usedSeats: u, totalSeats: o }),
                    }),
                ],
            }),
            (0, i.jsx)(ea, { user: d, isOwnUser: !0 }),
            A.map((e) => (0, i.jsx)(eo, { user: e, onRemove: () => r(e) }, e.id)),
            h.map((e) => (0, i.jsx)(ec, { user: e, onRemove: () => a(e) }, e.id)),
            Array.from({ length: c }).map((e, t) =>
                (0, i.jsx)(ed, { onInvite: s, canInvite: l }, `seat-available-${t}`),
            ),
        ],
    });
}
function eI(e) {
    let { subscription: t, analyticsLocations: n, disabled: s = !1 } = e,
        [r, a] = l.useState(!1),
        o = l.useCallback(async () => {
            a(!0);
            try {
                await (0, X.Ir)(t, n);
            } catch (e) {
                z.A.captureException(e, { extra: { subscriptionId: t.id } });
            } finally {
                a(!1);
            }
        }, [t, n]);
    return (0, i.jsx)(F.$, {
        variant: "expressive",
        size: "md",
        text: el.intl.string(ei.default.EFTJMQ),
        onClick: o,
        loading: r,
        disabled: s,
    });
}
function e_(e) {
    let { canInvite: t, onInvite: n } = e;
    return (0, i.jsx)(F.$, {
        variant: "primary",
        size: "md",
        fullWidth: !0,
        text: el.intl.string(ei.default.Tcmclj),
        onClick: n,
        disabled: !t,
    });
}
function eb(e) {
    let {
            subscription: t,
            analyticsLocations: s,
            isContinuationEnabled: r,
            churnUserDiscountOffer: a,
            disabled: o,
        } = e,
        u = l.useCallback(() => {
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
                return (n) => (0, i.jsx)(e, { ...n, premiumSubscription: t, analyticsLocations: s });
            });
        }, [t, s]),
        c =
            r && a?.discountId === em.Ki
                ? el.intl.formatToPlainString(eE.default.JsnZTi, { percent: a.discount.amount })
                : el.intl.string(ei.default.oO0EYw);
    return (0, i.jsx)(F.$, { variant: "secondary", size: "md", fullWidth: !0, text: c, onClick: u, disabled: o });
}
function ey(e) {
    let { subscription: t, analyticsLocations: s, churnUserDiscountOffer: r } = e,
        a = l.useCallback(() => {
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
                        analyticsLocations: s,
                        initialStep: W.g.CONFIRM_DISCOUNT,
                    });
            });
        }, [t, s]);
    return (0, i.jsx)(F.$, {
        variant: "secondary",
        size: "md",
        fullWidth: !0,
        text: el.intl.formatToPlainString(eE.default["eZa6K/"], { percent: r.discount.amount }),
        onClick: a,
    });
}
function eN(e) {
    let { subscription: t, analyticsLocations: s } = e,
        { premiumGroupMembers: r, isLoading: a } = (0, Z.A)(t.id),
        {
            numAvailableInvites: o,
            numTotalSeats: c,
            numUsedSeats: d,
        } = (0, u.cf)([q.A], () => ({
            numAvailableInvites: q.A.getNumAvailableInvites(),
            numTotalSeats: q.A.getNumTotalSeats(),
            numUsedSeats: q.A.getNumUsedSeats(),
        })),
        { status: m } = t,
        g = (0, Y.G)({ location: "PremiumGroupSubscriptionManageCard" }),
        { churnUserDiscountOffer: A } = (0, L.g5)(!g),
        E = A?.isApplied() === !0,
        h = (0, P.ki)(t),
        f = m === eA.Dmq.ACTIVE && null != t.renewalMutations,
        p = g && E && (h || f);
    function S() {
        (j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_INVITE_CLICKED, { subscription_id: t.id }),
            (0, k.mM)(async () => {
                let { default: e } = await Promise.all([n.e(614866), n.e(634508), n.e(490010), n.e(967884)]).then(
                    n.bind(n, 307399),
                );
                return (n) => (0, i.jsx)(e, { ...n, subscription: t });
            }));
    }
    let T = l.useMemo(() => !eg.BE.includes(t.status) && o > 0, [t.status, o]),
        { title: x, description: I } = (function () {
            if (p)
                return {
                    title: el.intl.string(ei.default.KME8Q6),
                    description: el.intl.format(eE.default.sv43VQ, {
                        endDate: t.currentPeriodEnd,
                        premiumGroupProductName: (0, eg.DP)(),
                    }),
                };
            switch (m) {
                case eA.Dmq.CANCELED:
                    return {
                        title: el.intl.string(ei.default.KME8Q6),
                        description: el.intl.format(ei.default["1sNA+Y"], {
                            endDate: t.currentPeriodEnd,
                            premiumGroupProductName: (0, eg.DP)(),
                        }),
                    };
                case eA.Dmq.PAUSED:
                    return {
                        title: el.intl.string(ei.default["4flKoC"]),
                        description: el.intl.format(ei.default["Q++BmO"], { premiumGroupProductName: (0, eg.DP)() }),
                    };
                case eA.Dmq.PAST_DUE:
                case eA.Dmq.ACCOUNT_HOLD:
                case eA.Dmq.BILLING_RETRY:
                    return {
                        title: el.intl.string(ei.default.cfeFEt),
                        description: el.intl.format(ei.default["5+LPUW"], {
                            endDate: t.currentPeriodEnd,
                            helpCenterLink: eg.TE,
                        }),
                    };
                default:
                    return {
                        title: el.intl.formatToPlainString(ei.default.NRCfnQ, {
                            premiumGroupProductName: (0, eg.DP)(),
                        }),
                        description: el.intl.format(ei.default.lvnrnb, {
                            totalSeats: 5,
                            premiumGroupProductName: (0, eg.DP)(),
                            helpCenterLink: eg.TE,
                        }),
                    };
            }
        })();
    return (0, i.jsxs)(B.h, {
        className: eh.kL,
        color: "nitro-pink",
        children: [
            (0, i.jsx)(ef, {}),
            (0, i.jsxs)("div", {
                className: eh.wS,
                children: [
                    (0, i.jsx)(ep, {
                        title: x,
                        description: I,
                        button: (function () {
                            if (h && !g) return (0, i.jsx)(eI, { subscription: t, analyticsLocations: s });
                            if (p) return (0, i.jsx)(eI, { subscription: t, analyticsLocations: s, disabled: !0 });
                            let e = h && A?.discountId === em.Ki;
                            return (0, i.jsxs)(V.B, {
                                direction: "vertical",
                                gap: 12,
                                children: [
                                    (0, i.jsx)(e_, { canInvite: T, onInvite: S }),
                                    e
                                        ? (0, i.jsx)(ey, {
                                              subscription: t,
                                              analyticsLocations: s,
                                              churnUserDiscountOffer: A,
                                          })
                                        : (0, i.jsx)(eb, {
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
                    (0, i.jsx)(ex, {
                        premiumGroupMembers: r,
                        isLoadingPremiumGroupMembers: a,
                        canInvite: T,
                        onInvite: S,
                        onRemoveMember: function (e) {
                            (j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_REMOVE_MEMBER_CLICKED, {
                                subscription_id: t.id,
                                member_user_id: e.id,
                            }),
                                (0, k.mM)(async () => {
                                    let { default: l } = await n.e(521305).then(n.bind(n, 391040));
                                    return (n) => (0, i.jsx)(l, { ...n, subscriptionId: t.id, member: e });
                                }));
                        },
                        onRemoveInvitedUser: function (e) {
                            j.default.track(eA.HAw.PREMIUM_GROUP_SUBSCRIPTION_CARD_CANCEL_INVITE_CLICKED, {
                                subscription_id: t.id,
                                invited_user_id: e.id,
                            });
                            let l = K.A.getInviteByUserId(e.id)?.invite;
                            (0, k.mM)(async () => {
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
var eC = n(615029),
    ev = n(947418),
    ej = n(687944),
    eO = n(972710),
    eP = n(358787),
    eD = n(621031),
    eR = n(28863),
    eL = n(109681);
function eG(e) {
    let { subscription: t, renewalMutations: l, className: s, analyticsLocation: a } = e,
        o = (0, I.A)(),
        { analyticsLocations: u } = (0, x.Ay)(),
        c = (0, P.Zb)(t.planId),
        m = (0, Y.G)({ location: "SubscriptionRenewalMutationNotice", autoTrackExposure: c }),
        g = t.currentPeriodEnd;
    return (
        o.fractionalState === em.xc.FP_SUB_PAUSED && (g = o.endsAt.toDate()),
        (0, i.jsxs)("div", {
            className: r()(eL.zr, s),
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
                    children: el.intl.format(el.t.ar1cPl, {
                        planName: t.hasExternalPlanChange ? (0, P.OU)(l) : P.Ay.getDisplayName(l.planId),
                        date: g,
                    }),
                }),
                t.isPurchasedExternally
                    ? null
                    : (0, i.jsx)(eR.Anchor, {
                          onClick: (e) => {
                              (e.preventDefault(),
                                  c && m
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
                                                    initialStep: W.g.CONFIRM,
                                                });
                                        })
                                      : (0, k.mM)(async () => {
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
                          className: eL.Lu,
                          children: el.intl.string(el.t["ETE/oC"]),
                      }),
            ],
        })
    );
}
var eM = n(290782),
    eU = n(72536);
function eV() {
    return (
        l.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_missing_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eU.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eU.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(m.E, { className: eU.Cy, variant: "body-sm/normal", children: el.intl.string(el.t.xFHEMa) }),
            ],
        })
    );
}
function ew() {
    return (
        l.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eU.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eU.Sh,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eU.Cy,
                    variant: "body-sm/normal",
                    children: el.intl.string(el.t["j+nuQZ"]),
                }),
            ],
        })
    );
}
function ek(e) {
    let { daysPastDue: t, subscription: n, openInvoiceId: s } = e,
        { analyticsLocations: r } = (0, x.Ay)(T.A.PAST_DUE_ONE_TIME_PAYMENT_METHOD_BANNER);
    return (
        l.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_invalid_payment_method" });
        }, []),
        (0, i.jsxs)("div", {
            className: eU.Zz,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: eU.Sh,
                    color: c.A.unsafe_rawColors.YELLOW_260.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eU.Cy,
                    variant: "body-sm/normal",
                    children: el.intl.format(el.t["0nbf/G"], {
                        daysPastDue: t,
                        paymentModalRedirect: () => {
                            (0, N.A)({ initialPlanId: n.planIdFromItems, openInvoiceId: s, analyticsLocations: r });
                        },
                    }),
                }),
            ],
        })
    );
}
function eF(e) {
    let { subscription: t, renewalInvoicePreview: n, openInvoice: l, className: s, fractionalPremiumInfo: a } = e;
    return (0, i.jsxs)("div", {
        className: r()(eU.KF, s),
        children: [
            (0, i.jsx)(g.D, {
                variant: "heading-sm/semibold",
                className: eU.QL,
                children: el.intl.string(el.t.KXQjfc),
            }),
            (0, i.jsx)("div", { children: P.Ay.getBillingInformationString(t, n, l, !1, a) }),
        ],
    });
}
function eB() {
    let e = (0, u.bG)([v.default], () => v.default.getCurrentUser()),
        t = null != e && e.isPremiumGroupMember();
    return (0, i.jsxs)("div", {
        children: [
            (0, i.jsx)(g.D, {
                variant: "heading-lg/semibold",
                className: eU.Gf,
                children: el.intl.string(el.t["/gs+Pz"]),
            }),
            (0, i.jsx)("p", { className: eU.yV, children: el.intl.string(el.t.D8UpUo) }),
            !t &&
                (0, i.jsx)(A.Z, {
                    className: eU.wb,
                    type: A.Z.Types.CUSTOM,
                    children: (0, i.jsxs)(b.A, {
                        align: b.A.Align.CENTER,
                        children: [
                            (0, i.jsx)(y.A, { game: null, size: y.M.SMALL, className: eU.pV }),
                            (0, i.jsx)("span", { className: eU.O, children: el.intl.string(el.t.xCRgr1) }),
                        ],
                    }),
                }),
            t && (0, i.jsx)(eT, { currentUser: e }),
        ],
    });
}
function eX(e) {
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
        [b] = (0, R.YV)(S);
    b = d ?? b;
    let y =
            null != m
                ? {}
                : {
                      subscriptionId: n.id,
                      renewal: !0,
                      applyEntitlements: !0,
                      analyticsLocations: p,
                      analyticsLocation: l,
                  },
        [N] = (0, R.YV)(y);
    N = m ?? N;
    let C = (0, I.A)(),
        v = (0, U.p)(),
        { discountInfo: j } = (0, M.k)(),
        O = P.Ay.isBaseSubscriptionCanceled(n),
        G = (0, ev.v)(n, s);
    if (null == b || null == N) return (0, i.jsx)(E.y, {});
    let V = G ? (0, L.Bv)(N) : null,
        w = null != V || (null != j && null != j.discountId && em.i_.includes(j.discountId)),
        k = !O && null != j && j.discountId === em.sC,
        F = G && ((O && null != v) || (!O && w));
    return (
        (t =
            k && null != j
                ? (0, i.jsx)(eC.A, {
                      subscription: n,
                      invoicePreview: N,
                      paymentSource: s,
                      discountInfo: j,
                      isLoading: a,
                      analyticsLocation: l,
                  })
                : F
                  ? (0, i.jsx)(ej.A, {
                        subscription: n,
                        invoicePreview: N,
                        paymentSource: s,
                        discountOffer: v,
                        renewalChurnDiscountInfo: V,
                        discountInfo: j,
                        isLoading: a,
                        analyticsLocation: l,
                    })
                  : (0, i.jsx)(eP.Ay, {
                        subscription: n,
                        currentInvoicePreview: b,
                        renewalInvoicePreview: N,
                        paymentSource: s,
                        busy: a,
                        analyticsLocation: l,
                    })),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsxs)("div", {
                    className: eU.fj,
                    children: [
                        !A && t,
                        (0, i.jsx)(eO.C, {
                            subscription: n,
                            renewalInvoicePreview: b,
                            fromStandaloneBillingPage: o,
                            fractionalPremiumInfo: C,
                            analyticsLocation: l,
                        }),
                    ],
                }),
                (0, i.jsx)("div", {
                    children: (0, i.jsx)(h.n, {
                        label: el.intl.string(el.t.Sb6wI1),
                        children: (0, i.jsxs)("div", {
                            className: eU.zH,
                            children: [
                                (0, i.jsx)(eF, {
                                    subscription: n,
                                    renewalInvoicePreview: N,
                                    className: eU.g4,
                                    fractionalPremiumInfo: C,
                                    openInvoice: g,
                                }),
                                (0, i.jsx)("div", {
                                    className: r()(eU.g4, { [eU.sE]: u }),
                                    children: (0, i.jsx)(f.D, {
                                        label:
                                            n.isPurchasedExternally && null != n.paymentGateway
                                                ? el.intl.formatToPlainString(
                                                      (0, _.dU)(el.t["rTk9v/"], eM.default.ysyLl5),
                                                      { paymentGatewayName: eA.qmC[n.paymentGateway] },
                                                  )
                                                : el.intl.string(el.t.iRzXKd),
                                        children: (0, i.jsx)(eD.A, {
                                            subscription: n,
                                            onPaymentSourceAdded: D.c_,
                                            highlightAddPaymentMethodButton: c || u,
                                            analyticsLocation: l,
                                            currentInvoicePreview: b,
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
let ez = new Set([eA.Dmq.ACTIVE, eA.Dmq.PAST_DUE, eA.Dmq.CANCELED, eA.Dmq.PAUSE_PENDING, eA.Dmq.PAUSED]);
function eH() {
    return (
        l.useEffect(() => {
            j.default.track(eA.HAw.TOOLTIP_VIEWED, { type: "subscription_settings_duplicate_subscriptions" });
        }, []),
        (0, i.jsxs)("div", {
            className: eU.oU,
            children: [
                (0, i.jsx)(d.CircleErrorIcon, {
                    size: "custom",
                    width: 20,
                    height: 20,
                    color: c.A.unsafe_rawColors.RED_360.css,
                }),
                (0, i.jsx)(m.E, {
                    className: eU.dk,
                    variant: "body-sm/normal",
                    children: el.intl.format(el.t["6eXiiC"], { helpCenterLink: O.A.getArticleURL(eA.MVz.NITRO) }),
                }),
            ],
        })
    );
}
function eY(e) {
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
    let A = (0, u.bG)([v.default], () => v.default.getCurrentUser()),
        { analyticsLocations: f } = (0, x.Ay)(T.A.SUBSCRIPTION_DETAILS),
        I = (0, U.p)(),
        b = null != s ? s.slice(1) : [],
        [y, N] = l.useState(0);
    (l.useEffect(() => {
        if (m)
            return (
                p.h.subscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e),
                () => {
                    p.h.unsubscribe("BILLING_SUBSCRIPTION_UPDATE_SUCCESS", e);
                }
            );
        function e(e) {
            e.subscription.id === n.id && N((e) => e + 1);
        }
    }, [n.id, m]),
        (0, S.Ay)(() => {
            function e() {
                return N((e) => e + 1);
            }
            return (
                p.h.subscribe("BILLING_USER_OFFER_REDEEMED", e),
                () => {
                    p.h.unsubscribe("BILLING_USER_OFFER_REDEEMED", e);
                }
            );
        }));
    let [j] = (0, R.YV)({
            subscriptionId: n.id,
            renewal: !0,
            analyticsLocations: f,
            analyticsLocation: d,
            fetchKey: y,
        }),
        [O] = (0, R.YV)({
            subscriptionId: n.id,
            renewal: !0,
            applyEntitlements: !0,
            analyticsLocations: f,
            analyticsLocation: d,
            userDiscountOfferId: I?.id,
            fetchKey: y,
        }),
        P = r?.invalid,
        D = (0, u.bG)([v.default], () => v.default.getCurrentUser()?.hasFreePremium()),
        L = o()(n.currentPeriodEnd),
        M = null != n.paymentSourceId,
        V = O?.total ?? 0,
        w =
            !M &&
            V > 0 &&
            (7 >= L.diff(o()(), "days") || n.status === eA.Dmq.PAST_DUE) &&
            !D &&
            !n.isPurchasedExternally,
        k = P && n.status === eA.Dmq.PAST_DUE && !D && !n.isPurchasedExternally,
        F = (0, G.l)(),
        B = !D && F,
        X = n?.status === eA.Dmq.PAST_DUE,
        z = X ? o()().diff(o()(n.currentPeriodStart), "days") : 0,
        H = null != A && A.isPremiumGroupPrimary(),
        Y = n.hasAnyPremiumGroup,
        [W] = (0, R.C8)({ subscriptionId: n.id, preventFetch: !(B || X) });
    return null == j || null == O
        ? (0, i.jsx)(E.y, {})
        : (null != n.renewalMutations &&
              ((n.renewalMutations.planId !== n.planId && !(0, C.m1)(n.renewalMutations.planId)) ||
                  n.hasExternalPlanChange) &&
              (t = (0, i.jsx)(eG, {
                  subscription: n,
                  renewalMutations: n.renewalMutations,
                  className: eU.Il,
                  analyticsLocation: d,
              })),
          (0, i.jsxs)(h.n, {
              label: el.intl.string((0, _.dU)(el.t["/gs+Pz"], eM.default.jttrNh)),
              description: el.intl.string(el.t.D8UpUo),
              children: [
                  w ? (0, i.jsx)(eV, {}) : null,
                  k ? (0, i.jsx)(ew, {}) : null,
                  B && null != W ? (0, i.jsx)(ek, { daysPastDue: z, subscription: n, openInvoiceId: W.id }) : null,
                  H && Y && (0, i.jsx)(eN, { subscription: n, analyticsLocations: f }),
                  t,
                  (0, i.jsxs)("div", {
                      children: [
                          (0, i.jsx)("div", {
                              className: b.length > 0 ? eU.HZ : eU.__invalid_singleSubscription,
                              children: (0, i.jsx)(eX, {
                                  subscription: n,
                                  analyticsLocation: d,
                                  paymentSource: r,
                                  busy: a,
                                  fromStandaloneBillingPage: c,
                                  showNoPaymentMethod: w,
                                  showInvalidPaymentMethod: k,
                                  fetchedCurrentInvoicePreview: j,
                                  fetchedRenewalInvoicePreview: O,
                                  fetchedOpenInvoice: W,
                                  isPremiumGroup: H,
                              }),
                          }),
                          b.map((e, t) =>
                              (0, i.jsxs)(
                                  "div",
                                  {
                                      className: eU.HZ,
                                      children: [
                                          (0, i.jsx)(g.D, {
                                              variant: "heading-sm/semibold",
                                              className: eU.dd,
                                              children: "Duplicate Subscriptions",
                                          }),
                                          (0, i.jsx)(eX, {
                                              subscription: e,
                                              analyticsLocation: d,
                                              paymentSource: r,
                                              busy: a,
                                              fromStandaloneBillingPage: c,
                                              showNoPaymentMethod: w,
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
