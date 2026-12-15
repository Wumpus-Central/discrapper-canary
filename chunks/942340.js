n(321073);
var r = n(582128),
    l = n(602853),
    i = n(646514),
    a = n(964486),
    s = n(558740),
    u = n(708146),
    o = n(648335),
    c = n(908166),
    d = n(818348);
let p = { fontSize: "16px", lineHeight: "20px", fontWeight: "500" },
    h = { spacingUnit: "3px", fontSizeSm: "13px" };
function f() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = (0, l.r)(i.A.colors.MODAL_BACKGROUND),
        n = (0, l.r)(i.A.colors.TEXT_STRONG),
        a = (0, l.r)(i.A.colors.INPUT_BACKGROUND_DEFAULT),
        s = (0, l.r)(i.A.colors.INPUT_BORDER_DEFAULT),
        u = e.theme ?? "flat",
        o = e.colorText ?? n.hex(),
        c = e.colorBackground ?? t.hex(),
        d = e.inputBackgroundColor ?? a.hex(),
        f = s.hex(),
        m = e.tabBackgroundColor ?? a.hex(),
        C = e.tabSelectedBackgroundColor ?? null,
        y = e.compact ?? !1;
    return {
        elementsAppearance: r.useMemo(
            () => ({
                theme: u,
                variables: { colorText: o, colorBackground: c, ...(y ? h : {}) },
                rules: {
                    ".Label": { ...p, color: o, marginBottom: "8px" },
                    ".Input": { backgroundColor: d, borderColor: f, borderWidth: "1px", borderStyle: "solid" },
                    ".Error": { ...p },
                    ".CheckboxInput": { border: `1px solid ${f}` },
                    ".Tab": { backgroundColor: m },
                    ...(null != C ? { ".Tab--selected": { backgroundColor: C } } : {}),
                    ".AccordionItem": { backgroundColor: c, borderColor: f },
                },
            }),
            [u, o, c, d, f, m, C, y],
        ),
        elementsAppearanceOptions: {
            theme: u,
            colorText: o,
            colorBackground: c,
            inputBackgroundColor: d,
            tabBackgroundColor: m,
        },
    };
}
n.d(
    t,
    {},
    {
        E: f,
        p: function (e) {
            let { onSetupError: t, elementsAppearanceOptions: n = {} } = e,
                [l, i] = r.useState(void 0),
                [p, h] = r.useState(null),
                [m, C] = r.useState(!0),
                [y, E] = r.useState([]),
                { createSetupIntentDeduped: _ } = (0, c.x)(),
                [g, S] = r.useState([]),
                { customPaymentMethods: I, customPaymentMethodIdsToSourceTypes: A } = r.useMemo(
                    () => ({
                        customPaymentMethods: (0, o.Dd)(y),
                        customPaymentMethodIdsToSourceTypes: y.reduce(
                            (e, t) => ((e[t.custom_payment_method_id] = t.payment_source_type), e),
                            {},
                        ),
                    }),
                    [y],
                ),
                x = r.useCallback(async () => {
                    try {
                        let e,
                            t,
                            { client_secret: n, custom_payment_methods: r, payment_method_order: l } = await _();
                        if (!Array.isArray(r)) {
                            let e = Error("Setup intent response is missing custom_payment_methods");
                            throw ((e.name = "MalformedSetupIntentResponse"), e);
                        }
                        (E(r),
                            i(n),
                            S(
                                null != l && Array.isArray(l)
                                    ? l
                                    : ((e = ["pix", "card"]),
                                      (t = r.find((e) => e.payment_source_type === d.he.PAYPAL)),
                                      null != t && e.push(t.custom_payment_method_id),
                                      e),
                            ));
                    } catch (e) {
                        (h(e), null != t && t(e), u.r.report({ site: "payment_element_setup" }, e));
                    }
                    C(!1);
                }, [t, _]);
            (0, a.Ay)(() => {
                x();
            });
            let { elementsAppearance: P, elementsAppearanceOptions: v } = f(n),
                R = (0, s.PU)(),
                T = r.useMemo(
                    () =>
                        m
                            ? null
                            : {
                                  clientSecret: l,
                                  appearance: P,
                                  locale: R,
                                  customPaymentMethods: I,
                                  paymentMethodCreation: "manual",
                              },
                    [P, R, l, I, m],
                ),
                b = {
                    setupError: p,
                    customPaymentMethods: I,
                    customPaymentMethodIdsToSourceTypes: A,
                    paymentMethodOrder: g,
                    elementsAppearanceOptions: v,
                };
            return null == l || null == T || m
                ? { ...b, isLoading: !0, elementsOptions: T, setupIntentSecret: l }
                : { ...b, isLoading: !1, elementsOptions: T, setupIntentSecret: l };
        },
    },
);
