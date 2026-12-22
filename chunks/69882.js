var l = a(477900),
    n = a(582128),
    r = a(503698),
    i = a.n(r);
if (529845 == a.j) var s = a(815390);
var o = a(683071),
    u = a(725836),
    c = a(176702),
    d = a(580133),
    h = a(169797),
    m = a(744615),
    p = a(652215),
    C = a(330446),
    A = a(146587),
    E = a(66414);
function y(e) {
    let { className: t, shouldShowUnifiedHeader: a, headerBadgeConfig: n } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            a ? (0, l.jsx)(u.UY, { children: (0, l.jsx)(d.f, { headerBadgeConfig: n }) }) : null,
            (0, l.jsx)(h.DJ, { className: i()(E.g4, t) }),
        ],
    });
}
function f(e) {
    return null != e && "object" == typeof e && "message" in e && "type" in e
        ? (0, l.jsx)(o.w, { type: e.type, hidden: e.hidden, message: e.message, role: e.role, action: e.action }, e.key)
        : (0, l.jsx)(n.Fragment, { children: e.directContent }, e.key);
}
function g(e) {
    return null == e || "" === e;
}
function P(e) {
    let { children: t, showUpperNoticesAboveGlobalNotices: a = !1 } = e,
        { errorMessage: r, errorAction: i, purchaseErrorMessage: s, richNotices: u } = (0, c.u)(),
        d = n.useRef(null);
    return (
        n.useEffect(() => {
            g(s) || null == d.current || d.current.scrollIntoView({ behavior: "smooth" });
        }, [s]),
        n.useMemo(() => {
            if (!(!g(r) || u.length > 0 || null != t)) return null;
            let e = (0, l.jsxs)(l.Fragment, {
                children: [
                    g(r) ? null : (0, l.jsx)(o.w, { type: "critical", message: r, role: "alert", action: i }),
                    u.map(f),
                ],
            });
            return (0, l.jsx)("div", {
                ref: d,
                className: E.dD,
                children: a
                    ? (0, l.jsxs)(l.Fragment, { children: [t, e] })
                    : (0, l.jsxs)(l.Fragment, { children: [e, t] }),
            });
        }, [r, i, u, t, a])
    );
}
function _(e) {
    return n.useMemo(
        () =>
            null == e
                ? null
                : Array.isArray(e)
                  ? 0 === e.length
                      ? null
                      : (0, l.jsx)(l.Fragment, { children: e.map((e) => f(e)) })
                  : null != e
                    ? f(e)
                    : null,
        [e],
    );
}
function T(e) {
    let { footerInlineNoticeProps: t } = e,
        a = _(t);
    return null == a ? null : (0, l.jsx)("div", { className: E.Uu, children: a });
}
function S(e) {
    let { upperInlineNoticeProps: t, shouldShowGlobalNotices: a, showUpperNoticesAboveGlobalNotices: r } = e,
        i = _(t);
    return n.useMemo(
        () =>
            null != i || a
                ? a
                    ? null != i
                        ? (0, l.jsx)(P, { showUpperNoticesAboveGlobalNotices: r, children: i })
                        : (0, l.jsx)(P, {})
                    : (0, l.jsx)("div", { className: E.dD, children: i })
                : null,
        [a, i, r],
    );
}
function x(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: E.uh, children: t });
}
a.d(
    t,
    {},
    {
        Ed: y,
        T_: function (e) {
            let {
                    upperInlineNoticeProps: t,
                    upperInlineNoticeContent: a,
                    planSelectContent: r,
                    purchaseItemContent: s,
                    subscriptionDetailsContent: o,
                    isStepLoading: c,
                    paymentMethodContent: h,
                    invoiceSummaryContent: p,
                    promotionalNoticeContent: f,
                    tenantProvidesPromotionalNoticeContainer: g,
                    legalContent: P,
                    invoiceTotalDueLabel: _ = A.intl.string(C.default.R0cZsM),
                    invoiceTotalDueValue: M,
                    shouldShowGlobalNotices: I,
                    showUpperNoticesAboveGlobalNotices: v,
                    footerInlineNoticeProps: R,
                    footerInlineNoticeContent: N,
                    headerBadgeConfig: k,
                    className: O,
                } = e,
                { setCheckoutFooterLineItemNode: L } = (0, u.ck)(),
                j = n.useMemo(() => (null == f ? null : g ? f : (0, l.jsx)(x, { children: f })), [f, g]);
            return c
                ? (0, l.jsx)(y, { className: O, shouldShowUnifiedHeader: !0 })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: i()(O, { [E.pg]: null == p }),
                              children: [
                                  null != a
                                      ? a
                                      : (0, l.jsx)(S, {
                                            upperInlineNoticeProps: t,
                                            shouldShowGlobalNotices: I,
                                            showUpperNoticesAboveGlobalNotices: v,
                                        }),
                                  r,
                                  null != r && null != s && (0, l.jsx)("div", { className: E.ls }),
                                  s,
                                  null != o && (0, l.jsx)("div", { className: E.P3, children: o }),
                                  (0, l.jsx)("div", { className: E.Jv, children: h }),
                                  null != p && (0, l.jsx)("div", { className: E.ZF, children: p }),
                              ],
                          }),
                          (0, l.jsx)(u.UY, { children: (0, l.jsx)(d.f, { headerBadgeConfig: k }) }),
                          (0, l.jsxs)(u.bx, {
                              children: [
                                  (0, l.jsx)("div", { ref: L }),
                                  null != _ && null != M && (0, l.jsx)(m.Qf, { className: E.NR, label: _, value: M }),
                                  j,
                                  P,
                                  null != N ? N : (0, l.jsx)(T, { footerInlineNoticeProps: R }),
                              ],
                          }),
                      ],
                  });
        },
        Wl: T,
        iA: x,
        yg: function () {
            return (0, l.jsx)(h.Jg, {
                transitionState: s.i.ENTERED,
                onClose: p.tEg,
                size: "md",
                isModalContentLoading: !0,
                children: (0, l.jsx)(y, { shouldShowUnifiedHeader: !0 }),
            });
        },
        zJ: S,
    },
);
