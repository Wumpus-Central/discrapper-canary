var l = n(477900),
    r = n(582128),
    i = n(643909),
    o = n(855986),
    a = n(783327),
    s = n(166532),
    u = n(287809),
    c = n(129230),
    d = n(240248),
    C = n(558740),
    h = n(116673),
    m = n(942340),
    E = n(648335),
    p = n(652215),
    f = n(818348),
    _ = n(400400);
let A = { type: "tabs" },
    g = r.memo(function (e) {
        let {
                paymentMethodOrder: t,
                wallets: n = [],
                layout: a = A,
                customPaymentMethodIdsToSourceTypes: d,
                analyticsContext: C,
                options: h,
                onChange: m,
                step: _,
                ...g
            } = e,
            S = (0, o.bG)([u.default], () => {
                let e = u.default.getCurrentUser();
                return null != e ? e.email : null;
            }),
            N = (0, o.bG)([u.default], () => {
                let e = u.default.getCurrentUser();
                return null != e ? e.globalName : null;
            }),
            T = r.useCallback(
                (e) => {
                    if (_ !== s.pn.PAYMENT_ELEMENT) return;
                    let t = (0, E.Wn)(e.value.type, d);
                    if ((null != m && m(e, t), null != C)) {
                        let { contextMetadata: n, activitySessionId: l, analyticsData: r } = C,
                            i = null != t && t !== f.he.PAYMENT_REQUEST ? E.mr[t] : e.value.type;
                        c.default.track(p.HAw.PAYMENT_ELEMENT_CHANGED, {
                            load_id: n.loadId,
                            activity_session_id: l,
                            payment_element_selected_method: i,
                            payment_source_type: t,
                            complete: e.complete,
                            empty: e.empty,
                            ...("string" == typeof r.location ? { location: r.location } : void 0),
                        });
                    }
                },
                [m, C, _, d],
            ),
            I = r.useMemo(
                () => ({
                    applePay: n.includes("applePay") ? "auto" : "never",
                    googlePay: n.includes("googlePay") ? "auto" : "never",
                    link: n.includes("link") ? "auto" : "never",
                }),
                [n],
            ),
            y = r.useMemo(
                () => ({ billingDetails: { ...(null != S && { email: S }), ...(null != N && { name: N }) } }),
                [S, N],
            ),
            O = r.useMemo(
                () => ({
                    id: "stripe-payment-element",
                    options: { layout: a, wallets: I, defaultValues: y, paymentMethodOrder: t, ...h },
                    onChange: T,
                    ...g,
                }),
                [a, I, y, h, g, T, t],
            );
        return (0, l.jsx)(i.PaymentElement, { ...O });
    });
function S(e) {
    let { children: t } = e,
        n = (0, a.S)(),
        { elementsAppearance: r } = (0, m.E)(),
        o = (0, C.PU)();
    return (0, l.jsx)(i.Elements, {
        stripe: n,
        options: { appearance: r, locale: o, mode: "setup", currency: "usd" },
        children: t,
    });
}
function N(e) {
    return null != e && null != e && (!(0, d.uJ)(e.line1) || !(0, d.uJ)(e.city));
}
let T = r.memo(function (e) {
    let {
            options: t,
            renderAsStandaloneElement: n,
            addressElementOnChangeFired: o,
            billingAddressInfo: a,
            internalKey: s,
            ...u
        } = e,
        c = (0, h.z)(),
        m = null != c && c.length > 0 ? c[0] : (0, d.uJ)(a.country) ? "" : a.country,
        E = r.useMemo(() => {
            let { name: e, address: t } = (0, C._Z)({ ...a, country: m });
            return null != t && N(t)
                ? {
                      ...(null != e && "" !== e && { name: e }),
                      address: Object.fromEntries(
                          Object.entries(t).filter((e) => {
                              let [t, n] = e;
                              return void 0 !== n;
                          }),
                      ),
                  }
                : null != e && "" !== e
                  ? { name: e }
                  : null != t && null != t.country && o
                    ? { address: { country: m } }
                    : void 0;
        }, [a, o, m]),
        p = r.useMemo(() => (null != c && c.length > 0 ? c : void 0), [c]),
        f = r.useMemo(
            () =>
                (0, l.jsx)(
                    i.AddressElement,
                    { options: { mode: "billing", defaultValues: E, allowedCountries: p, ...t }, ...u },
                    s,
                ),
            [E, p, t, u, s],
        );
    return n
        ? (0, l.jsxs)(S, {
              children: [
                  (0, l.jsx)("div", {
                      className: _.R,
                      children: (0, l.jsx)(i.PaymentElement, { id: "stripe-payment-element" }),
                  }),
                  f,
              ],
          })
        : f;
});
n.d(t, {}, { KS: T, Wf: g, ZB: N });
