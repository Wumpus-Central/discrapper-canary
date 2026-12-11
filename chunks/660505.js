n.d(t, { Y: () => w });
var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(417604),
    o = n(166532),
    u = n(482132),
    c = n(216641),
    d = n(375299),
    m = n(503698),
    p = n.n(m),
    h = n(834730),
    C = n(28863),
    f = n(683071),
    E = n(891197),
    S = n(708146),
    g = n(125114),
    I = n(752266),
    y = n(901112),
    A = n(901930),
    v = n(725836),
    P = n(580133),
    x = n(125423),
    _ = n(60498),
    T = n(146587),
    b = n(663466);
function N() {
    let e = (0, x.t4)((e) => (0, g.qn)(e.order));
    return null == e || null == e.redirect_url
        ? null
        : (0, l.jsx)(h.E, {
              variant: "body-md/normal",
              children: T.intl.format(_.default.fJnl1h, {
                  reopenHook: (t, n) => (0, l.jsx)(C.Anchor, { onClick: () => (0, g.DL)(e), children: t }, n),
              }),
          });
}
function j() {
    let { stripeNextActionContext: e, merchantAccountId: t } = (0, x.t4)((e) => ({
            stripeNextActionContext: (0, g.yi)(e.order),
            merchantAccountId: (0, g.rH)(e.order),
        })),
        n = i.useCallback(() => {
            null != e && (0, y.A)(e, t);
        }, [e, t]),
        r = i.useCallback((e, t) => (0, l.jsx)(C.Anchor, { onClick: n, children: e }, t), [n]);
    return null == e
        ? null
        : (0, l.jsx)(h.E, { variant: "body-md/normal", children: T.intl.format(_.default.Ap5au4, { reopenHook: r }) });
}
function R() {
    let e = (0, x.Q9)(),
        t = (0, x.t4)((e) => (0, g.pk)(e.order)),
        n = i.useRef(!1),
        r = i.useCallback(async () => {
            let { order: t, fetchAndStoreOrder: l } = e.getState();
            if (null != t && !n.current) {
                n.current = !0;
                try {
                    await l(t.id);
                    let { order: n, getIsOrderSigningInProgress: i, setPurchaseError: r } = e.getState(),
                        a = (0, g.pk)(n);
                    if (!i() || null == a) return;
                    (await (0, I.$)(a, (0, g.rH)(n)), r(null));
                } catch (e) {
                    S.r.report({ site: "payment_authentication" }, e);
                } finally {
                    n.current = !1;
                }
            }
        }, [e]);
    return null == t
        ? null
        : (0, l.jsx)(h.E, {
              variant: "body-md/normal",
              children: (0, l.jsx)(C.Anchor, { onClick: r, children: T.intl.string(T.t["7NqTJn"]) }),
          });
}
function O() {
    let { error: e, errorMessage: t } = (0, A.j)({});
    return null != e
        ? (0, l.jsxs)("div", {
              className: p()(b.kL, b.z3),
              role: "status",
              children: [
                  (0, l.jsx)("div", {
                      className: b.lm,
                      children: (0, l.jsx)(f.w, { type: "critical", message: t, role: "alert" }),
                  }),
                  (0, l.jsx)(R, {}),
              ],
          })
        : (0, l.jsxs)("div", {
              className: b.kL,
              role: "status",
              children: [(0, l.jsx)(E.N, {}), (0, l.jsx)(N, {}), (0, l.jsx)(j, {})],
          });
}
function L() {
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(v.UY, { children: (0, l.jsx)(P.f, {}) }), (0, l.jsx)(O, {})],
    });
}
var M = n(202475),
    k = n(883645);
function w(e) {
    let {
            renderStepBody: t,
            tenantCheckoutFooterProps: n,
            isTrial: r,
            handleStepChange: m,
            analyticsData: p,
            analyticsLocation: h,
            handlePaymentSourceAdd: C,
        } = e,
        {
            paymentSourceId: f,
            purchaseError: E,
            setCheckoutCurrency: S,
            isOrderSigningInProgress: g,
        } = (0, x.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            purchaseError: e.purchaseError,
            setCheckoutCurrency: e.setCheckoutCurrency,
            isOrderSigningInProgress: e.getIsOrderSigningInProgress(),
        })),
        I = (0, k.s2)();
    a()(null != I, "Step should be set");
    let y = i.useRef(null),
        { paymentSources: A } = (0, M.j)(),
        v = (0, c.W)(A, f),
        P = (0, s.iB)({ paymentSourceId: f, location: "CheckoutBaseReviewStep" }),
        _ = (0, x.t4)((e) =>
            e.getIsReviewSubmitDisabled({ paymentSource: v, isWalletPurchaseDisabled: P, isTrial: r }),
        );
    i.useEffect(() => {
        null != E && null != y.current && y.current.scrollIntoView({ behavior: "smooth" });
    }, [E]);
    let T = n.onBack,
        b = i.useCallback(() => {
            (S(void 0), null != T && T());
        }, [S, T]),
        N = i.useMemo(() => t(), [t]),
        j = (0, l.jsx)(d.U, {
            ...n,
            onBack: b,
            onPaymentSourceAdd: C,
            disableSubmit: _,
            analyticsLocation: h,
            baseAnalyticsData: p,
            handleStepChange: m,
            postPurchaseStep: o.pn.CONFIRM,
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(u.dZ, { children: g ? (0, l.jsx)(L, {}) : N }), (0, l.jsx)(u.UX, { children: j })],
    });
}
