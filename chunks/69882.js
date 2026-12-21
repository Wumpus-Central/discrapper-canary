var l = n(477900),
    r = n(582128),
    i = n(503698),
    o = n.n(i),
    a = n(683071),
    s = n(725836),
    u = n(176702),
    c = n(580133),
    d = n(169797),
    C = n(744615);
n(652215);
var h = n(330446),
    m = n(146587),
    E = n(66414);
function p(e) {
    let { className: t, shouldShowUnifiedHeader: n, headerBadgeConfig: r } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            n ? (0, l.jsx)(s.UY, { children: (0, l.jsx)(c.f, { headerBadgeConfig: r }) }) : null,
            (0, l.jsx)(d.DJ, { className: o()(E.g4, t) }),
        ],
    });
}
function f(e) {
    return null != e && "object" == typeof e && "message" in e && "type" in e
        ? (0, l.jsx)(a.w, { type: e.type, hidden: e.hidden, message: e.message, role: e.role }, e.key)
        : (0, l.jsx)(r.Fragment, { children: e.directContent }, e.key);
}
function _(e) {
    return null == e || "" === e;
}
function A(e) {
    let { children: t, showUpperNoticesAboveGlobalNotices: n = !1 } = e,
        { errorMessage: i, errorAction: o, purchaseErrorMessage: s, richNotices: c } = (0, u.u)(),
        d = r.useRef(null);
    return (
        r.useEffect(() => {
            _(s) || null == d.current || d.current.scrollIntoView({ behavior: "smooth" });
        }, [s]),
        r.useMemo(() => {
            if (!(!_(i) || c.length > 0 || null != t)) return null;
            let e = (0, l.jsxs)(l.Fragment, {
                children: [
                    _(i) ? null : (0, l.jsx)(a.w, { type: "critical", message: i, role: "alert", action: o }),
                    c.map(f),
                ],
            });
            return (0, l.jsx)("div", {
                ref: d,
                className: E.dD,
                children: n
                    ? (0, l.jsxs)(l.Fragment, { children: [t, e] })
                    : (0, l.jsxs)(l.Fragment, { children: [e, t] }),
            });
        }, [i, o, c, t, n])
    );
}
function g(e) {
    return r.useMemo(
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
function S(e) {
    let { footerInlineNoticeProps: t } = e,
        n = g(t);
    return null == n ? null : (0, l.jsx)("div", { className: E.Uu, children: n });
}
function N(e) {
    let { upperInlineNoticeProps: t, shouldShowGlobalNotices: n, showUpperNoticesAboveGlobalNotices: i } = e,
        o = g(t);
    return r.useMemo(
        () =>
            null != o || n
                ? n
                    ? null != o
                        ? (0, l.jsx)(A, { showUpperNoticesAboveGlobalNotices: i, children: o })
                        : (0, l.jsx)(A, {})
                    : (0, l.jsx)("div", { className: E.dD, children: o })
                : null,
        [n, o, i],
    );
}
function T(e) {
    let { children: t } = e;
    return (0, l.jsx)("div", { className: E.uh, children: t });
}
n.d(
    t,
    {},
    {
        Ed: p,
        T_: function (e) {
            let {
                    upperInlineNoticeProps: t,
                    upperInlineNoticeContent: n,
                    planSelectContent: i,
                    purchaseItemContent: a,
                    subscriptionDetailsContent: u,
                    isStepLoading: d,
                    paymentMethodContent: f,
                    invoiceSummaryContent: _,
                    promotionalNoticeContent: A,
                    tenantProvidesPromotionalNoticeContainer: g,
                    legalContent: I,
                    invoiceTotalDueLabel: y = m.intl.string(h.default.R0cZsM),
                    invoiceTotalDueValue: O,
                    shouldShowGlobalNotices: R,
                    showUpperNoticesAboveGlobalNotices: k,
                    footerInlineNoticeProps: x,
                    footerInlineNoticeContent: v,
                    headerBadgeConfig: L,
                    className: P,
                } = e,
                { setCheckoutFooterLineItemNode: G } = (0, s.ck)(),
                U = r.useMemo(() => (null == A ? null : g ? A : (0, l.jsx)(T, { children: A })), [A, g]);
            return d
                ? (0, l.jsx)(p, { className: P, shouldShowUnifiedHeader: !0 })
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsxs)("div", {
                              className: o()(P, { [E.pg]: null == _ }),
                              children: [
                                  null != n
                                      ? n
                                      : (0, l.jsx)(N, {
                                            upperInlineNoticeProps: t,
                                            shouldShowGlobalNotices: R,
                                            showUpperNoticesAboveGlobalNotices: k,
                                        }),
                                  i,
                                  null != i && null != a && (0, l.jsx)("div", { className: E.ls }),
                                  a,
                                  null != u && (0, l.jsx)("div", { className: E.P3, children: u }),
                                  (0, l.jsx)("div", { className: E.Jv, children: f }),
                                  null != _ && (0, l.jsx)("div", { className: E.ZF, children: _ }),
                              ],
                          }),
                          (0, l.jsx)(s.UY, { children: (0, l.jsx)(c.f, { headerBadgeConfig: L }) }),
                          (0, l.jsxs)(s.bx, {
                              children: [
                                  (0, l.jsx)("div", { ref: G }),
                                  null != y && null != O && (0, l.jsx)(C.Qf, { className: E.NR, label: y, value: O }),
                                  U,
                                  I,
                                  null != v ? v : (0, l.jsx)(S, { footerInlineNoticeProps: x }),
                              ],
                          }),
                      ],
                  });
        },
        Wl: S,
        iA: T,
        zJ: N,
    },
);
