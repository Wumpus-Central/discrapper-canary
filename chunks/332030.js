s.d(t, { A: () => b });
var n = s(477900);
s(582128);
var r = s(503698),
    a = s.n(r),
    i = s(855986),
    l = s(935462),
    o = s(534514),
    c = s(315629),
    u = s(805251),
    d = s(883645),
    E = s(125423),
    m = s(166532),
    _ = s(834730),
    N = s(147925),
    p = s(146587),
    A = s(629979);
function T(e) {
    let { breadcrumb: t, isActiveBreadcrumb: s, isFinalBreadcrumb: r, separatorClassName: i } = e;
    return (0, n.jsxs)(
        "div",
        {
            "aria-current": s ? "step" : void 0,
            className: a()(A.hj, { [A.jQ]: r }),
            children: [
                (0, n.jsx)(_.E, {
                    variant: "body-sm/medium",
                    color: s ? "text-strong" : "text-muted",
                    children: t.label,
                }),
                r
                    ? null
                    : (0, n.jsx)(N.A, { "aria-hidden": !0, className: a()(A.LJ, i), direction: N.A.Directions.RIGHT }),
            ],
        },
        t.id,
    );
}
let I = function (e) {
    let { breadcrumbs: t, activeId: s, className: r, separatorClassName: i } = e;
    return (0, n.jsx)("nav", {
        "aria-label": p.intl.string(p.t.TfxqUO),
        className: a()(A.jD, r),
        children: t.map((e, r) =>
            (0, n.jsx)(
                T,
                {
                    breadcrumb: e,
                    isActiveBreadcrumb: e.id === s,
                    isFinalBreadcrumb: r === t.length - 1,
                    separatorClassName: i,
                },
                e.id,
            ),
        ),
    });
};
var S = s(573359),
    L = s(423814),
    h = s(77528),
    f = s(795269),
    C = s(221549);
let R = function (e) {
    let { discountAmount: t } = e,
        s = (0, h.V)(),
        r = null != s && s.isReferralTrial,
        a = p.intl.string(p.t.IBYG5U);
    return (
        void 0 !== t
            ? (a = p.intl.formatToPlainString(p.t.iiLbvu, { percent: t }))
            : r && (a = p.intl.string(p.t.gtNqJQ)),
        (0, n.jsx)("div", { className: C.f, children: (0, n.jsx)(f.R, { text: a }) })
    );
};
var x = s(682901),
    g = s(88001),
    D = s(910705),
    j = s(592551),
    y = s(232266),
    O = s(243002),
    P = s(303930),
    M = s(241988);
function v(e) {
    let { isOneStepCheckout: t, headerText: s, step: r, filteredBreadcrumbs: a } = e;
    if (t)
        return (0, n.jsx)("div", {
            className: D.r9,
            children: (0, n.jsx)(o.D, { variant: "heading-sm/semibold", children: s }),
        });
    let i = a.length > 1;
    return (0, n.jsxs)("div", {
        className: D.go,
        children: [
            (0, n.jsx)(o.D, { variant: "body-lg/semibold", children: s }),
            i && (0, n.jsx)(I, { activeId: r, breadcrumbs: a }),
        ],
    });
}
function U(e) {
    let { isTier2: t } = e,
        s = t ? O : "/assets/947416a0e8a7172a.svg";
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)("img", { src: t ? y : "/assets/792ab98da2b21b02.svg", alt: "", className: D.mR }),
            (0, n.jsx)("img", { src: s, alt: "", className: D.dz }),
            (0, n.jsx)("img", { src: s, alt: "", className: D.lM }),
        ],
    });
}
let b = function (e) {
    let {
            hideCloseButton: t = !1,
            hideCloseOnFullScreen: s,
            onClose: r,
            upgradeToPremiumType: _,
            isEligibleForTrial: N = !1,
            showTrialBadge: A = !1,
            showDiscountBadge: T = !1,
            isPremiumGroupPurchase: I = !1,
            forceBrandRefreshHeader: h = !1,
        } = e,
        f = _ === x.PremiumTypes.TIER_2,
        C = (0, L.O)(),
        y = C?.discount?.amount,
        { startedPaymentFlowWithPaymentSources: O, isInOneStepSubscriptionCheckout: b } = (0, E.t4)((e) => ({
            startedPaymentFlowWithPaymentSources: e.startedPaymentFlowWithPaymentSources,
            isInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout({ isTrial: N }),
        })),
        G = (0, i.bG)([S.A], () => S.A.isDisplayingWowMomentConfirmation),
        { step: B, breadcrumbsData: w } = (0, d.Ay)();
    if (!h && (null == w || 0 === w.length)) return null;
    let V = (w ?? []).flatMap((e) => {
        let t = e.useBreadcrumbLabel(N),
            s = e.sectionHeaderText;
        return null != t ? { id: e.id, label: t, sectionHeaderText: s } : [];
    });
    if (!h && 0 === V.length) return null;
    let F = (V = V.filter((e) => {
            if (I && e.id === m.pn.PLAN_SELECT) return !1;
            let t = e.id !== m.pn.ADD_PAYMENT_STEPS,
                s = e.id === m.pn.ADD_PAYMENT_STEPS && !O;
            return !N || t || s;
        })).find((e) => e.id === B),
        H = F?.sectionHeaderText?.() ?? F?.label,
        k = (null == B || B !== m.pn.PLAN_SELECT) && null != H && null != B,
        W = b && k && B === m.pn.REVIEW,
        Y = f ? "nitro-pink" : "nitro-green",
        z = I ? (0, g.DP)() : f ? p.intl.string(p.t.lG6a5x) : p.intl.string(p.t["t9uG/o"]),
        K = D.kL,
        X = a()(D.N1, j.headerGradient);
    return G
        ? (0, n.jsx)("div", { className: K, children: (0, n.jsx)(c.h, { color: Y, className: X }) })
        : (0, n.jsxs)("div", {
              className: K,
              children: [
                  (0, n.jsxs)(c.h, {
                      color: Y,
                      className: a()(X, { [D.s1]: !k }),
                      children: [
                          (0, n.jsx)(U, { isTier2: f }),
                          !t &&
                              (0, n.jsx)(l.s_, {
                                  "data-migration-pending": !0,
                                  hideOnFullscreen: s,
                                  onClick: r,
                                  className: D.Ep,
                              }),
                          (0, n.jsx)("img", { src: f ? M : P, alt: "", className: W ? D.i_ : D.kX }),
                          (0, n.jsxs)("div", {
                              className: D.FS,
                              children: [
                                  I &&
                                      (0, n.jsx)("div", {
                                          className: D.$N,
                                          children: (0, n.jsx)(u.E, { type: "beta", variant: "expressive" }),
                                      }),
                                  (0, n.jsx)(o.D, { variant: "nitro-sm", color: "text-strong", children: z }),
                              ],
                          }),
                      ],
                  }),
                  (A || T) && (0, n.jsx)(R, { discountAmount: y }),
                  k && (0, n.jsx)(v, { isOneStepCheckout: b, headerText: H, step: B, filteredBreadcrumbs: V }),
              ],
          });
};
