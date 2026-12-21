n.d(t, { A: () => k });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(916218),
    o = n(613412),
    u = n(855986),
    c = n(314116),
    d = n(858899),
    g = n(825484),
    m = n(43990),
    A = n(403581),
    E = n(834730),
    h = n(73825),
    S = n(803306),
    f = n(793574),
    p = n(688810),
    b = n(139286),
    x = n(669815),
    T = n(626584),
    I = n(287809),
    _ = n(97352),
    y = n(166403),
    N = n(129230),
    C = n(427262),
    v = n(428152),
    j = n(192308),
    O = n(682901),
    D = n(652215),
    P = n(240964),
    R = n(146587),
    L = n(330446),
    U = n(808532);
let G = new T.A("GiftedSubscriptionsSection");
function M(e) {
    let { subscription: t, rowState: l, recipientTag: r } = e,
        { analyticsLocations: a } = (0, p.Ay)(),
        [o, u] = s.useState(!1),
        { id: A, currentPeriodEnd: E, planId: S } = t,
        f = s.useCallback(() => {
            (N.default.track(D.HAw.GIFTED_SUBSCRIPTION_CANCEL_CLICKED, {
                subscription_id: A,
                gift_subscription_plan_id: S,
                row_state: l.kind,
                location_stack: a,
            }),
                (0, c.A)({
                    title: R.intl.string(R.t.LZunzZ),
                    subtitle:
                        "pending" === l.kind || null == r
                            ? R.intl.string(P.default["1T/Qjw"])
                            : R.intl.formatToPlainString(P.default.VPktVS, { endDate: E, username: r }),
                    confirmText: R.intl.string(R.t["cY+Oob"]),
                    cancelText: R.intl.string(P.default["3T+pGu"]),
                    variant: "critical",
                    onConfirm: async () => {
                        try {
                            await x.M2(A, a);
                        } catch (e) {
                            throw (G.error("Failed to cancel gifted subscription", e), e);
                        }
                        try {
                            await x.hP();
                        } catch (e) {
                            G.error("Failed to refresh subscriptions after canceling a gifted subscription", e);
                        }
                    },
                }));
        }, [l.kind, A, S, E, r, a]),
        b = s.useCallback(async () => {
            u(!0);
            try {
                (await (async function () {
                    _.A.isLoadedForSKU(O.V4) || (await (0, h.ur)(O.V4));
                })(),
                    await x.QP(t, a));
            } catch (e) {
                (G.error("Failed to re-subscribe to gifted subscription", e),
                    (0, d.P0)({ text: R.intl.string(R.t["5mlOCW"]), variant: "critical" }));
            } finally {
                u(!1);
            }
        }, [t, a]),
        T = s.useCallback(() => {
            var e;
            ((e = { subscriptionId: A, analyticsLocations: a }),
                (0, j.mM)(async () => {
                    let { default: t } = await n.e(857661).then(n.bind(n, 900492));
                    return (n) => (0, i.jsx)(t, { ...n, ...e });
                }));
        }, [A, a]),
        I = (function (e, t) {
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
        })(t, l),
        y = "pending" === l.kind ? l.isCanceled : "canceled" === l.kind && l.canResubscribe,
        C = "payment_failed" === l.kind;
    return I || y || C
        ? (0, i.jsxs)(g.e, {
              size: "sm",
              children: [
                  C && (0, i.jsx)(m.$, { variant: "primary", text: R.intl.string(R.t["7spYft"]), onClick: T }),
                  y && (0, i.jsx)(m.$, { variant: "primary", text: R.intl.string(R.t.iIvF2z), loading: o, onClick: b }),
                  I && (0, i.jsx)(m.$, { variant: "secondary", text: R.intl.string(R.t["ETE/oC"]), onClick: f }),
              ],
          })
        : null;
}
function w(e) {
    var t, n;
    let l,
        r,
        o,
        { subscription: c } = e,
        d = (0, v.MJ)(c),
        g =
            ((t = "pending" === d.kind ? null : d.recipientUserId),
            (l = (0, u.bG)([I.default], () => (null != t ? I.default.getUser(t) : null))),
            (r = (0, C.xG)(l, { decoration: "auto" })),
            s.useEffect(() => {
                null != t &&
                    (async function (e) {
                        try {
                            await (0, S.wz)(e);
                        } catch {}
                    })(t);
            }, [t]),
            null != l ? r : null),
        m = null != g ? R.intl.formatToPlainString(P.default.kVUGot, { username: g }) : null,
        h = [],
        f = null;
    switch (d.kind) {
        case "pending":
            ((h = [R.intl.formatToPlainString(R.t.nZBvUR, { hours: Math.max(0, (0, a.A)(d.expiresAt, new Date())) })]),
                d.isCanceled && (f = R.intl.string(P.default.bWW0Gp)));
            break;
        case "active":
            h = [m, R.intl.formatToPlainString(L.default.MR4VnX, { renewalDate: d.renewsAt })];
            break;
        case "canceled":
        case "payment_failed":
            ((h = [m]), (f = R.intl.string("canceled" === d.kind ? P.default.bWW0Gp : P.default.nZIlOV)));
    }
    let p = h.filter((e) => null != e);
    return (0, i.jsxs)("div", {
        className: U.nM,
        children: [
            (0, i.jsxs)("div", {
                className: U.M4,
                children: [
                    (0, i.jsx)("div", {
                        className: U.Kk,
                        "aria-hidden": !0,
                        children: (0, i.jsx)(A.NitroWheelIcon, { size: "md", color: "currentColor" }),
                    }),
                    (0, i.jsxs)("div", {
                        className: U.zH,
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
                            p.length > 0 &&
                                (0, i.jsx)(E.E, {
                                    variant: "body-sm/medium",
                                    color: "text-muted",
                                    tag: "span",
                                    lineClamp: 1,
                                    children: p.map((e, t) =>
                                        (0, i.jsxs)(
                                            s.Fragment,
                                            {
                                                children: [
                                                    t > 0 && (0, i.jsx)("span", { className: U.me, children: "\xb7" }),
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
                className: U.Rd,
                children: [
                    null != f &&
                        (0, i.jsx)(E.E, {
                            variant: "body-md/medium",
                            color: "text-feedback-warning",
                            tag: "span",
                            children: f,
                        }),
                    (0, i.jsx)(M, { subscription: c, rowState: d, recipientTag: g }),
                ],
            }),
        ],
    });
}
let V = s.memo(function (e) {
    let { subscriptionId: t } = e,
        n = (0, u.bG)([y.A], () => y.A.getSubscriptionById(t));
    return null != n && (0, v.VF)(n) ? (0, i.jsx)(w, { subscription: n }) : null;
});
function k(e) {
    let { subscriptionIds: t, className: n } = e,
        { analyticsLocations: l } = (0, p.Ay)(f.A.GIFTED_SUBSCRIPTIONS_SECTION),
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
        [c] = s.useState(a);
    return (
        (0, b.A)(
            {
                name: o.ImpressionNames.GIFTED_SUBSCRIPTIONS_SECTION,
                type: o.ImpressionTypes.VIEW,
                properties: { ...c, location_stack: l },
            },
            { trackOnInitialLoad: !0 },
        ),
        (0, i.jsx)(p.f5, {
            value: l,
            children: (0, i.jsxs)("div", {
                className: r()(U.uW, n),
                children: [
                    (0, i.jsx)(E.E, {
                        variant: "body-lg/medium",
                        color: "text-strong",
                        children: R.intl.string(P.default.HLHZSh),
                    }),
                    (0, i.jsx)("div", {
                        className: U.p_,
                        children: t.map((e) => (0, i.jsx)(V, { subscriptionId: e }, e)),
                    }),
                ],
            }),
        })
    );
}
