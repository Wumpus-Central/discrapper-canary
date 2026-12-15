var l = a(477900),
    n = a(582128),
    r = a(643909),
    i = a(855986),
    s = a(783327),
    o = a(166532),
    u = a(287809),
    c = a(129230),
    h = a(240248),
    d = a(558740),
    p = a(116673),
    m = a(942340),
    C = a(648335),
    A = a(652215),
    E = a(818348),
    y = a(400400);
let f = { type: "tabs" },
    g = n.memo(function (e) {
        let {
                paymentMethodOrder: t,
                wallets: a = [],
                layout: s = f,
                customPaymentMethodIdsToSourceTypes: h,
                analyticsContext: d,
                options: p,
                onChange: m,
                step: y,
                ...g
            } = e,
            P = (0, i.bG)([u.default], () => {
                let e = u.default.getCurrentUser();
                return null != e ? e.email : null;
            }),
            _ = (0, i.bG)([u.default], () => {
                let e = u.default.getCurrentUser();
                return null != e ? e.globalName : null;
            }),
            T = n.useCallback(
                (e) => {
                    if (y !== o.pn.PAYMENT_ELEMENT) return;
                    let t = (0, C.Wn)(e.value.type, h);
                    if ((null != m && m(e, t), null != d)) {
                        let { contextMetadata: a, activitySessionId: l, analyticsData: n } = d,
                            r = null != t && t !== E.he.PAYMENT_REQUEST ? C.mr[t] : e.value.type;
                        c.default.track(A.HAw.PAYMENT_ELEMENT_CHANGED, {
                            load_id: a.loadId,
                            activity_session_id: l,
                            payment_element_selected_method: r,
                            payment_source_type: t,
                            complete: e.complete,
                            empty: e.empty,
                            ...("string" == typeof n.location ? { location: n.location } : void 0),
                        });
                    }
                },
                [m, d, y, h],
            ),
            S = n.useMemo(
                () => ({
                    applePay: a.includes("applePay") ? "auto" : "never",
                    googlePay: a.includes("googlePay") ? "auto" : "never",
                    link: a.includes("link") ? "auto" : "never",
                }),
                [a],
            ),
            x = n.useMemo(
                () => ({ billingDetails: { ...(null != P && { email: P }), ...(null != _ && { name: _ }) } }),
                [P, _],
            ),
            M = n.useMemo(
                () => ({
                    id: "stripe-payment-element",
                    options: { layout: s, wallets: S, defaultValues: x, paymentMethodOrder: t, ...p },
                    onChange: T,
                    ...g,
                }),
                [s, S, x, p, g, T, t],
            );
        return (0, l.jsx)(r.PaymentElement, { ...M });
    });
function P(e) {
    let { children: t } = e,
        a = (0, s.S)(),
        { elementsAppearance: n } = (0, m.E)(),
        i = (0, d.PU)();
    return (0, l.jsx)(r.Elements, {
        stripe: a,
        options: { appearance: n, locale: i, mode: "setup", currency: "usd" },
        children: t,
    });
}
function _(e) {
    return null != e && null != e && (!(0, h.uJ)(e.line1) || !(0, h.uJ)(e.city));
}
let T = n.memo(function (e) {
    let {
            options: t,
            renderAsStandaloneElement: a,
            addressElementOnChangeFired: i,
            billingAddressInfo: s,
            internalKey: o,
            ...u
        } = e,
        c = (0, p.z)(),
        m = null != c && c.length > 0 ? c[0] : (0, h.uJ)(s.country) ? "" : s.country,
        C = n.useMemo(() => {
            let { name: e, address: t } = (0, d._Z)({ ...s, country: m });
            return null != t && _(t)
                ? {
                      ...(null != e && "" !== e && { name: e }),
                      address: Object.fromEntries(
                          Object.entries(t).filter((e) => {
                              let [t, a] = e;
                              return void 0 !== a;
                          }),
                      ),
                  }
                : null != e && "" !== e
                  ? { name: e }
                  : null != t && null != t.country && i
                    ? { address: { country: m } }
                    : void 0;
        }, [s, i, m]),
        A = n.useMemo(() => (null != c && c.length > 0 ? c : void 0), [c]),
        E = n.useMemo(
            () =>
                (0, l.jsx)(
                    r.AddressElement,
                    { options: { mode: "billing", defaultValues: C, allowedCountries: A, ...t }, ...u },
                    o,
                ),
            [C, A, t, u, o],
        );
    return a
        ? (0, l.jsxs)(P, {
              children: [
                  (0, l.jsx)("div", {
                      className: y.R,
                      children: (0, l.jsx)(r.PaymentElement, { id: "stripe-payment-element" }),
                  }),
                  E,
              ],
          })
        : E;
});
a.d(t, {}, { KS: T, Wf: g, ZB: _ });
