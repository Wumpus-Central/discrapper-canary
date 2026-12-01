n.d(t, { A: () => k });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(916218),
    o = n(613412),
    u = n(855986),
    c = n(314116),
    d = n(858899),
    m = n(825484),
    g = n(821609),
    A = n(403581),
    E = n(834730),
    h = n(73825),
    f = n(803306),
    p = n(793574),
    S = n(688810),
    T = n(139286),
    x = n(669815),
    I = n(626584),
    _ = n(287809),
    b = n(97352),
    y = n(166403),
    N = n(129230),
    C = n(427262),
    v = n(428152),
    j = n(192308),
    O = n(682901),
    D = n(652215),
    P = n(67640),
    R = n(792996),
    L = n(60498),
    G = n(808532);
let M = new I.A("GiftedSubscriptionsSection");
function U(e) {
    let { subscription: t, rowState: s, recipientTag: r } = e,
        { analyticsLocations: a } = (0, S.Ay)(),
        [o, u] = l.useState(!1),
        { id: A, currentPeriodEnd: E, planId: f } = t,
        p = l.useCallback(() => {
            (N.default.track(D.HAw.GIFTED_SUBSCRIPTION_CANCEL_CLICKED, {
                subscription_id: A,
                gift_subscription_plan_id: f,
                row_state: s.kind,
                location_stack: a,
            }),
                (0, c.A)({
                    title: R.intl.string(R.t.LZunzZ),
                    subtitle:
                        "pending" === s.kind || null == r
                            ? R.intl.string(P.default["1T/Qjw"])
                            : R.intl.formatToPlainString(P.default.VPktVS, { endDate: E, username: r }),
                    confirmText: R.intl.string(R.t["cY+Oob"]),
                    cancelText: R.intl.string(P.default["3T+pGu"]),
                    variant: "critical",
                    onConfirm: async () => {
                        try {
                            await x.M2(A, a);
                        } catch (e) {
                            throw (M.error("Failed to cancel gifted subscription", e), e);
                        }
                        try {
                            await x.hP();
                        } catch (e) {
                            M.error("Failed to refresh subscriptions after canceling a gifted subscription", e);
                        }
                    },
                }));
        }, [s.kind, A, f, E, r, a]),
        T = l.useCallback(async () => {
            u(!0);
            try {
                (await (async function () {
                    b.A.isLoadedForSKU(O.V4) || (await (0, h.ur)(O.V4));
                })(),
                    await x.QP(t, a));
            } catch (e) {
                (M.error("Failed to re-subscribe to gifted subscription", e),
                    (0, d.P0)({ text: R.intl.string(R.t["5mlOCW"]), variant: "critical" }));
            } finally {
                u(!1);
            }
        }, [t, a]),
        I = l.useCallback(() => {
            var e;
            ((e = { subscriptionId: A, analyticsLocations: a }),
                (0, j.mM)(async () => {
                    let { default: t } = await n.e(857661).then(n.bind(n, 900492));
                    return (n) => (0, i.jsx)(t, { ...n, ...e });
                }));
        }, [A, a]),
        _ = (function (e, t) {
            if (e.status !== D.Dmq.ACTIVE) return !1;
            switch (t.kind) {
                case "pending":
                    return !t.isCanceled;
                case "active":
                    return !0;
                case "payment_failed":
                case "canceled":
                    return !1;
            }
        })(t, s),
        y = "pending" === s.kind ? s.isCanceled : "canceled" === s.kind && s.canResubscribe,
        C = "payment_failed" === s.kind;
    return _ || y || C
        ? (0, i.jsxs)(m.e, {
              size: "sm",
              children: [
                  C && (0, i.jsx)(g.$, { variant: "primary", text: R.intl.string(R.t["7spYft"]), onClick: I }),
                  y && (0, i.jsx)(g.$, { variant: "primary", text: R.intl.string(R.t.iIvF2z), loading: o, onClick: T }),
                  _ && (0, i.jsx)(g.$, { variant: "secondary", text: R.intl.string(R.t["ETE/oC"]), onClick: p }),
              ],
          })
        : null;
}
function V(e) {
    var t, n;
    let s,
        r,
        o,
        { subscription: c } = e,
        d = (0, v.MJ)(c),
        m =
            ((t = "pending" === d.kind ? null : d.recipientUserId),
            (s = (0, u.bG)([_.default], () => (null != t ? _.default.getUser(t) : null))),
            (r = (0, C.xG)(s, { decoration: "auto" })),
            l.useEffect(() => {
                null != t &&
                    (async function (e) {
                        try {
                            await (0, f.wz)(e);
                        } catch {}
                    })(t);
            }, [t]),
            null != s ? r : null),
        g = null != m ? R.intl.formatToPlainString(P.default.kVUGot, { username: m }) : null,
        h = [],
        p = null;
    switch (d.kind) {
        case "pending":
            ((h = [R.intl.formatToPlainString(R.t.nZBvUR, { hours: Math.max(0, (0, a.A)(d.expiresAt, new Date())) })]),
                d.isCanceled && (p = R.intl.string(P.default.bWW0Gp)));
            break;
        case "active":
            h = [g, R.intl.formatToPlainString(L.default.MR4VnX, { renewalDate: d.renewsAt })];
            break;
        case "canceled":
        case "payment_failed":
            ((h = [g]), (p = R.intl.string("canceled" === d.kind ? P.default.bWW0Gp : P.default.nZIlOV)));
    }
    let S = h.filter((e) => null != e);
    return (0, i.jsxs)("div", {
        className: G.nM,
        children: [
            (0, i.jsxs)("div", {
                className: G.M4,
                children: [
                    (0, i.jsx)("div", {
                        className: G.Kk,
                        "aria-hidden": !0,
                        children: (0, i.jsx)(A.NitroWheelIcon, { size: "md", color: "currentColor" }),
                    }),
                    (0, i.jsxs)("div", {
                        className: G.zH,
                        children: [
                            (0, i.jsx)(E.E, {
                                variant: "body-md/semibold",
                                color: "text-default",
                                tag: "span",
                                lineClamp: 1,
                                children:
                                    ((n = c.planId),
                                    null == (o = (0, v.Tr)(n))
                                        ? R.intl.string(R.t.lG6a5x)
                                        : R.intl.formatToPlainString(
                                              o.interval === O.WT.MONTH ? P.default.DLvbaf : P.default.eXhipA,
                                              { intervalCount: o.intervalCount },
                                          )),
                            }),
                            S.length > 0 &&
                                (0, i.jsx)(E.E, {
                                    variant: "body-sm/medium",
                                    color: "text-muted",
                                    tag: "span",
                                    lineClamp: 1,
                                    children: S.map((e, t) =>
                                        (0, i.jsxs)(
                                            l.Fragment,
                                            {
                                                children: [
                                                    t > 0 && (0, i.jsx)("span", { className: G.me, children: "\xb7" }),
                                                    e,
                                                ],
                                            },
                                            e,
                                        ),
                                    ),
                                }),
                        ],
                    }),
                ],
            }),
            (0, i.jsxs)("div", {
                className: G.Rd,
                children: [
                    null != p &&
                        (0, i.jsx)(E.E, {
                            variant: "body-md/medium",
                            color: "text-feedback-warning",
                            tag: "span",
                            children: p,
                        }),
                    (0, i.jsx)(U, { subscription: c, rowState: d, recipientTag: m }),
                ],
            }),
        ],
    });
}
let w = l.memo(function (e) {
    let { subscriptionId: t } = e,
        n = (0, u.bG)([y.A], () => y.A.getSubscriptionById(t));
    return null != n && (0, v.VF)(n) ? (0, i.jsx)(V, { subscription: n }) : null;
});
function k(e) {
    let { subscriptionIds: t, className: n } = e,
        { analyticsLocations: s } = (0, S.Ay)(p.A.GIFTED_SUBSCRIPTIONS_SECTION),
        a = (0, u.cf)(
            [y.A],
            () => {
                let e = { pending_count: 0, active_count: 0, canceled_count: 0, payment_failed_count: 0 };
                for (let n of t) {
                    let t = y.A.getSubscriptionById(n);
                    if (null != t && (0, v.VF)(t))
                        switch ((0, v.MJ)(t).kind) {
                            case "pending":
                                e.pending_count++;
                                break;
                            case "active":
                                e.active_count++;
                                break;
                            case "canceled":
                                e.canceled_count++;
                                break;
                            case "payment_failed":
                                e.payment_failed_count++;
                        }
                }
                return e;
            },
            [t],
        ),
        [c] = l.useState(a);
    return (
        (0, T.A)(
            {
                name: o.ImpressionNames.GIFTED_SUBSCRIPTIONS_SECTION,
                type: o.ImpressionTypes.VIEW,
                properties: { ...c, location_stack: s },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, i.jsx)(S.f5, {
            value: s,
            children: (0, i.jsxs)("div", {
                className: r()(G.uW, n),
                children: [
                    (0, i.jsx)(E.E, {
                        variant: "body-lg/medium",
                        color: "text-strong",
                        children: R.intl.string(P.default.HLHZSh),
                    }),
                    (0, i.jsx)("div", {
                        className: G.p_,
                        children: t.map((e) => (0, i.jsx)(w, { subscriptionId: e }, e)),
                    }),
                ],
            }),
        })
    );
}
