n.d(t, { Y: () => w });
var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(417604),
    o = n(166532),
    u = n(482132),
    c = n(216641),
    d = n(108740),
    m = n(503698),
    p = n.n(m),
    h = n(834730),
    f = n(28863),
    C = n(683071),
    g = n(891197),
    E = n(708146),
    S = n(125114),
    I = n(752266),
    y = n(901112),
    A = n(901930),
    v = n(725836),
    P = n(580133),
    x = n(682689),
    _ = n(549652),
    T = n(146587),
    b = n(663466);
function N() {
    let e = (0, x.t4)((e) => (0, S.qn)(e.order));
    return null == e || null == e.redirect_url
        ? null
        : (0, l.jsx)(h.E, {
              variant: "body-md/normal",
              children: T.intl.format(_.default.fJnl1h, {
                  reopenHook: (t, n) => (0, l.jsx)(f.Anchor, { onClick: () => (0, S.DL)(e), children: t }, n),
              }),
          });
}
function j() {
    let { stripeNextActionContext: e, merchantAccountId: t } = (0, x.t4)((e) => ({
            stripeNextActionContext: (0, S.yi)(e.order),
            merchantAccountId: (0, S.rH)(e.order),
        })),
        n = i.useCallback(() => {
            null != e && (0, y.A)(e, t);
        }, [e, t]),
        r = i.useCallback((e, t) => (0, l.jsx)(f.Anchor, { onClick: n, children: e }, t), [n]);
    return null == e
        ? null
        : (0, l.jsx)(h.E, { variant: "body-md/normal", children: T.intl.format(_.default.Ap5au4, { reopenHook: r }) });
}
function R() {
    let e = (0, x.Q9)(),
        t = (0, x.t4)((e) => (0, S.pk)(e.order)),
        n = i.useRef(!1),
        r = i.useCallback(async () => {
            let { order: t, fetchAndStoreOrder: l } = e.getState();
            if (null != t && !n.current) {
                n.current = !0;
                try {
                    await l(t.id);
                    let { order: n, getIsOrderSigningInProgress: i, setPurchaseError: r } = e.getState(),
                        a = (0, S.pk)(n);
                    if (!i() || null == a) return;
                    (await (0, I.$)(a, (0, S.rH)(n)), r(null));
                } catch (e) {
                    E.r.report({ site: "payment_authentication" }, e);
                } finally {
                    n.current = !1;
                }
            }
        }, [e]);
    return null == t
        ? null
        : (0, l.jsx)(h.E, {
              variant: "body-md/normal",
              children: (0, l.jsx)(f.Anchor, { onClick: r, children: T.intl.string(T.t["7NqTJn"]) }),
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
                      children: (0, l.jsx)(C.w, { type: "critical", message: t, role: "alert" }),
                  }),
                  (0, l.jsx)(R, {}),
              ],
          })
        : (0, l.jsxs)("div", {
              className: b.kL,
              role: "status",
              children: [(0, l.jsx)(g.N, {}), (0, l.jsx)(N, {}), (0, l.jsx)(j, {})],
          });
}
function M() {
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(v.UY, { children: (0, l.jsx)(P.f, {}) }), (0, l.jsx)(O, {})],
    });
}
var L = n(202475),
    k = n(883645);
function w(e) {
    let {
            renderStepBody: t,
            tenantCheckoutFooterProps: n,
            isTrial: r,
            handleStepChange: m,
            analyticsData: p,
            analyticsLocation: h,
            handlePaymentSourceAdd: f,
        } = e,
        {
            paymentSourceId: C,
            purchaseError: g,
            setCheckoutCurrency: E,
            isOrderSigningInProgress: S,
        } = (0, x.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            purchaseError: e.purchaseError,
            setCheckoutCurrency: e.setCheckoutCurrency,
            isOrderSigningInProgress: e.getIsOrderSigningInProgress(),
        })),
        I = (0, k.s2)();
    a()(null != I, "Step should be set");
    let y = i.useRef(null),
        { paymentSources: A } = (0, L.j)(),
        v = (0, c.W)(A, C),
        P = (0, s.iB)({ paymentSourceId: C, location: "CheckoutBaseReviewStep" }),
        _ = (0, x.t4)((e) =>
            e.getIsReviewSubmitDisabled({ paymentSource: v, isWalletPurchaseDisabled: P, isTrial: r }),
        );
    i.useEffect(() => {
        null != g && null != y.current && y.current.scrollIntoView({ behavior: "smooth" });
    }, [g]);
    let T = n.onBack,
        b = i.useCallback(() => {
            (E(void 0), null != T && T());
        }, [E, T]),
        N = i.useMemo(() => t(), [t]),
        j = (0, l.jsx)(d.U, {
            ...n,
            onBack: b,
            onPaymentSourceAdd: f,
            disableSubmit: _,
            analyticsLocation: h,
            baseAnalyticsData: p,
            handleStepChange: m,
            postPurchaseStep: o.pn.CONFIRM,
        });
    return (0, l.jsxs)(l.Fragment, {
        children: [(0, l.jsx)(u.dZ, { children: S ? (0, l.jsx)(M, {}) : N }), (0, l.jsx)(u.UX, { children: j })],
    });
}
