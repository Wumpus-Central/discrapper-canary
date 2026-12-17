var i = n(477900);
n(582128);
var s = n(284009),
    l = n.n(s),
    r = n(20742),
    a = n(234103),
    o = n(632088),
    u = n(285756),
    c = n(166532),
    d = n(671334),
    g = n(146587),
    m = n(998973);
function A(e) {
    let {
            transitionState: t,
            analyticsLocation: n,
            onClose: s,
            onAddPaymentSource: u,
            toastContent: A,
            initialStep: E = c.pn.PAYMENT_ELEMENT,
            overwriteSubscriptionPaymentSource: S = !1,
        } = e,
        h = (0, d.p)(),
        f = (0, d.Y)({
            addPaymentMethodStepState: h,
            initialStep: E,
            prependSteps: [],
            appendSteps: [],
            onReturn: () => {
                s();
            },
            onComplete: (e, t) => {
                (l()(null != t, "paymentSource missing"), u?.(t), s());
            },
            onStepChange: () => {},
            header: (0, i.jsx)(r.rQ, { title: g.intl.string(g.t.eQ2bLp) }),
            analyticsLocation: n,
            toastContent: A,
            overwriteSubscriptionPaymentSource: S,
        });
    return (0, i.jsx)(a.d, {
        transitionState: t,
        onClose: s,
        size: "md",
        "aria-label": g.intl.string(g.t.eQ2bLp),
        contentOutsideContainer: (0, i.jsx)(o.A, {}),
        children: (0, i.jsx)("form", {
            className: m.Zd,
            onSubmit: function (e) {
                e.preventDefault();
            },
            children: f,
        }),
    });
}
n.d(
    t,
    {},
    {
        default: function (e) {
            return (0, i.jsx)(u.M, {
                activeSubscription: null,
                stepConfigs: [],
                skuIDs: [],
                children: (0, i.jsx)(A, { ...e }),
            });
        },
    },
);
