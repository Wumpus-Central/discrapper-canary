var i = n(477900),
    s = n(582128),
    l = n(435558),
    r = n.n(l),
    a = n(855986),
    o = n(404938),
    u = n(234103),
    c = n(430993),
    d = n(696208),
    g = n(123292),
    m = n(289873),
    A = n(683071),
    E = n(559201),
    h = n(793574),
    S = n(688810),
    f = n(669815),
    p = n(531260),
    b = n(725836),
    x = n(169797),
    T = n(543767),
    I = n(253390),
    _ = n(735164),
    y = n(24659),
    N = n(178368),
    C = n(97352),
    v = n(166403),
    j = n(473145),
    O = n(927578),
    D = n(580630),
    P = n(682502),
    R = n(816571),
    L = n(682901),
    U = n(818348),
    G = n(146587),
    M = n(119757);
function w(e) {
    let {
            premiumSubscription: t,
            fractionalPremiumInfo: n,
            isInventory: s,
            onNext: l,
            onClose: r,
            transitionState: a,
        } = e,
        u = G.intl.format(G.t.otHdfR, { endDate: t.currentPeriodEnd });
    t.isPurchasedExternally && null != t.paymentGateway
        ? (u = G.intl.format(G.t.HbpFLg, {
              paymentGatewayName: U.qm[t.paymentGateway],
              subscriptionManagementLink: (0, O.tW)(t.paymentGateway, "SUBSCRIPTION_MANAGEMENT"),
          }))
        : t.isPausedForFractionalPremium
          ? (u = G.intl.format(G.t.Hzqe6y, { expirationDate: n.endsAt.toDate() }))
          : s && (u = G.intl.format(G.t.gXSnul, { endDate: t.currentPeriodEnd }));
    let c = s ? G.intl.string(G.t.iIoSd6) : G.intl.string(G.t.Skzv0u),
        d = t.isPurchasedExternally
            ? []
            : [
                  { variant: "secondary", text: G.intl.string(G.t["ETE/oC"]), onClick: r },
                  { variant: "primary", text: G.intl.string(G.t.PDTjLN), onClick: l },
              ];
    return (0, i.jsx)(o.a, {
        transitionState: a,
        onClose: r,
        size: "sm",
        title: c,
        actions: d,
        children: (0, i.jsx)("div", { className: M.rf, children: (0, i.jsx)("div", { children: u }) }),
    });
}
function V(e) {
    let {
            premiumSubscription: t,
            guildBoostSlotId: n,
            fractionalPremiumInfo: l,
            transitionState: o,
            onBack: p,
            onNext: v,
            onClose: P,
        } = e,
        [R, U] = s.useState(!1),
        [w, V] = s.useState(null),
        [k, F] = s.useMemo(() => {
            try {
                return [(0, I.v)(t, -1), !1];
            } catch {
                return [[], !0];
            }
        }, [t]),
        W = s.useRef(P);
    (s.useEffect(() => {
        W.current = P;
    }),
        s.useEffect(() => {
            F && W.current();
        }, [F]));
    let { premiumSubscriptionPlan: B, premiumGuildPlan: z } = (0, a.cf)([C.A], () => {
            let e = C.A.get(t.planId);
            return {
                premiumSubscriptionPlan: e,
                premiumGuildPlan:
                    null != e ? C.A.getForSkuAndInterval((0, O.mH)(L.pe.GUILD), e.interval, e.intervalCount) : null,
            };
        }),
        { analyticsLocations: H } = (0, S.Ay)(),
        [Y] = (0, T.YV)({
            subscriptionId: t.id,
            renewal: !0,
            currency: t.currency,
            paymentSourceId: t.paymentSourceId,
            analyticsLocations: H,
            analyticsLocation: h.A.GUILD_BOOST_SLOT_CANCELLATION_MODAL_CURRENT_INVOICE_PREVIEW,
        }),
        K = null != z ? (0, O.Om)(t, k[0]?.quantity ?? 0, z.id) : null,
        [q] = (0, T.YV)({
            subscriptionId: t.id,
            items: K,
            renewal: !0,
            analyticsLocations: H,
            analyticsLocation: h.A.GUILD_BOOST_SLOT_CANCELLATION_MODAL_RENEWAL_INVOICE_PREVIEW,
        });
    if (null == q || null == B || null == z || null == Y)
        return (0, i.jsxs)(u.d, {
            transitionState: o,
            onClose: P,
            "aria-label": G.intl.string(G.t.CRwE7n),
            children: [
                (0, i.jsx)(b.e0, { children: (0, i.jsx)(x.s3, { title: G.intl.string(G.t.CRwE7n) }) }),
                (0, i.jsx)(c.c, { children: (0, i.jsx)("div", { className: M.Lq, children: (0, i.jsx)(m.y, {}) }) }),
            ],
        });
    let X =
            (t.items.some((e) => {
                let { planId: t } = e;
                return !L.pW.has(t);
            }) &&
                null == t.renewalMutations) ||
            t.renewalMutations?.items.find((e) => {
                let { planId: t } = e;
                return !L.pW.has(t);
            }) != null,
        Z = k.some((e) => {
            let { planId: t } = e;
            return L.pW.has(t);
        }),
        Q = X || Z ? q.total - Y.total : -Y.total,
        { interval: J, intervalCount: $ } = B,
        ee = G.intl.format(G.t["0W23cu"], { endDate: q.subscriptionPeriodStart });
    return (
        t.isPausedForFractionalPremium &&
            l.fetched &&
            (ee = G.intl.format(G.t.eb0xgS, { expirationDate: l.endsAt.toDate() })),
        (0, i.jsxs)(u.d, {
            transitionState: o,
            onClose: P,
            "aria-label": G.intl.string(G.t.CRwE7n),
            children: [
                (0, i.jsx)(b.e0, { children: (0, i.jsx)(x.s3, { title: G.intl.string(G.t.CRwE7n) }) }),
                (0, i.jsx)(c.c, {
                    children: (0, i.jsxs)("div", {
                        className: M.rf,
                        children: [
                            null !== w &&
                                (0, i.jsx)("div", {
                                    className: M.z3,
                                    children: (0, i.jsx)(A.w, { type: "critical", message: w, role: "alert" }),
                                }),
                            (0, i.jsx)("div", { children: ee }),
                            (0, i.jsxs)(_.Yx, {
                                className: M.S,
                                children: [
                                    (0, i.jsx)(_.Xd, { children: G.intl.string(G.t.iqhIp4) }),
                                    (0, i.jsx)(_.oR, {
                                        label: G.intl.format(G.t["Vg+LRr"], { subscriptionCount: 1 }),
                                        value: (0, D.CE)((0, D.$g)(Q, t.currency), J, $),
                                        className: M.Au,
                                    }),
                                    null != K && K.length > 0
                                        ? (0, i.jsxs)("div", {
                                              children: [
                                                  (0, i.jsx)(_.pK, {}),
                                                  (0, i.jsx)(y.Hc, { renewalInvoice: q, isUpdate: !0 }),
                                              ],
                                          })
                                        : null,
                                ],
                            }),
                        ],
                    }),
                }),
                (0, i.jsx)(d.H, {
                    leading: (0, i.jsx)(g.Q, { text: G.intl.string(G.t["13/7kX"]), onClick: p, variant: "secondary" }),
                    actions: [
                        {
                            variant: "critical-primary",
                            text: G.intl.string(G.t["/AS/gM"]),
                            disabled: R,
                            loading: R,
                            onClick: async function () {
                                try {
                                    (U(!0),
                                        V(null),
                                        await (async function (e, t, n, i) {
                                            let s,
                                                l,
                                                a =
                                                    null != i
                                                        ? i
                                                        : ((s = Object.values(N.A.boostSlots)),
                                                          (l = r().sortBy(
                                                              s.filter((e) => !(0, j.I5)(e)),
                                                              (e) => [
                                                                  null != e.premiumGuildSubscription,
                                                                  null != e.cooldownEndsAt
                                                                      ? new Date(e.cooldownEndsAt)
                                                                      : null,
                                                              ],
                                                          )[0]),
                                                          null != l ? l.id : null);
                                            if (null == a) throw Error("No slot to cancel");
                                            let o = (0, O.aE)(e, t);
                                            (await (0, E.HJ)(a),
                                                await (0, f.nV)(
                                                    e,
                                                    { items: o },
                                                    { amount: 0, currency: e.currency },
                                                    (0, O.UC)(o, e.currency, e.paymentSourceId),
                                                    n,
                                                ));
                                        })(t, k, H, n),
                                        v());
                                } catch (e) {
                                    (V(G.intl.string(G.t["5mlOCW"])), U(!1));
                                }
                            },
                        },
                    ],
                }),
            ],
        })
    );
}
function k(e) {
    let { premiumSubscription: t, fractionalPremiumInfo: n, onClose: s, transitionState: l } = e,
        r = t.currentPeriodEnd;
    t.isPausedForFractionalPremium && (r = n.endsAt.toDate());
    let a = [{ variant: "primary", text: G.intl.string(G.t.BddRzS), onClick: s }];
    return (0, i.jsx)(o.a, {
        transitionState: l,
        onClose: s,
        size: "sm",
        title: G.intl.string(G.t["fZzV/B"]),
        actions: a,
        children: (0, i.jsx)("div", {
            className: M.rf,
            children: (0, i.jsx)("div", { children: G.intl.format(G.t["H+z0ns"], { endDate: r }) }),
        }),
    });
}
function F(e) {
    let { step: t } = e;
    throw new P.f({ message: `Unexpected step: ${t}`, extraSentryInformation: { step: t } });
}
n.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                { guildBoostSlot: n, transitionState: l, onClose: r } = e;
            s.useEffect(() => {
                v.A.hasFetchedSubscriptions() || (0, f.hP)();
            }, []);
            let o = (0, a.bG)([v.A], () => v.A.getPremiumTypeSubscription()),
                d = (0, p.A)(),
                [g, A] = s.useState(1),
                { analyticsLocations: E } = (0, S.Ay)(h.A.GUILD_BOOST_CANCELLATION_MODAL);
            if (null == o)
                t = (0, i.jsxs)(u.d, {
                    transitionState: l,
                    onClose: r,
                    "aria-label": G.intl.string(G.t.CRwE7n),
                    children: [
                        (0, i.jsx)(b.e0, { children: (0, i.jsx)(x.s3, { title: G.intl.string(G.t.CRwE7n) }) }),
                        (0, i.jsx)(c.c, {
                            children: (0, i.jsx)("div", { className: M.Lq, children: (0, i.jsx)(m.y, {}) }),
                        }),
                    ],
                });
            else
                switch (g) {
                    case 1:
                        t = (0, i.jsx)(w, {
                            premiumSubscription: o,
                            fractionalPremiumInfo: d,
                            isInventory: null == n.premiumGuildSubscription,
                            onNext: () => A(2),
                            onClose: r,
                            transitionState: l,
                        });
                        break;
                    case 2:
                        t = (0, i.jsx)(V, {
                            premiumSubscription: o,
                            guildBoostSlotId: n.id,
                            fractionalPremiumInfo: d,
                            transitionState: l,
                            onBack: () => A(1),
                            onNext: () => A(3),
                            onClose: r,
                        });
                        break;
                    case 3:
                        t = (0, i.jsx)(k, {
                            premiumSubscription: o,
                            fractionalPremiumInfo: d,
                            onClose: r,
                            transitionState: l,
                        });
                        break;
                    default:
                        t = (0, i.jsx)(F, { step: g });
                }
            return (0, i.jsx)(S.f5, {
                value: E,
                children: (0, i.jsx)(R.d, { errorHandlingBehavior: "close-and-alert", guildBoostSlot: n, children: t }),
            });
        },
    },
);
