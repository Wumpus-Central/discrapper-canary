n.d(t, { rV: () => v, _5: () => x });
var r = n(477900),
    l = n(582128),
    i = n(20742),
    a = n(430993),
    s = n(331322),
    u = n(834730),
    o = n(43990),
    c = n(534479),
    d = n(708146),
    p = n(977445),
    h = n(624210),
    f = n(41793),
    m = n(937427),
    C = n(129230),
    y = n(120700),
    E = n(652215),
    _ = n(818348);
let g = new Set([y.C.COLLECTIBLES_CHECKOUT, y.C.SLAYER_STOREFRONT_CHECKOUT]);
var S = n(169797),
    I = n(146587);
let A = l.createContext({ order: null, isOrderCreationEnabled: !1 });
function x() {
    return l.useContext(A);
}
function P(e) {
    let { renderModalProps: t, children: n } = e,
        l = (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(i.rQ, {}), (0, r.jsx)(a.c, { children: n })] });
    return null != t ? (0, r.jsx)(S.Jg, { ...t, children: l }) : l;
}
function v(e) {
    let {
            loadId: t,
            skuIDs: n,
            applicationId: i,
            paymentGateway: a,
            checkoutFlow: y,
            isGift: S,
            onOrderCreated: x,
            renderModalProps: v,
            children: R,
        } = e,
        {
            order: T,
            isCreateOrderLoading: b,
            createOrderError: M,
            retryCreateOrder: k,
            shouldBlockOnOrderCreation: L,
            isOrderCreationEnabled: N,
        } = (function (e) {
            let t,
                {
                    skuIDs: n,
                    applicationId: r,
                    paymentGateway: i,
                    checkoutFlow: a,
                    isGift: s,
                    loadId: u,
                    onOrderCreated: o,
                } = e,
                c = f.A.useConfig({ location: "payment_modal" }).enabled,
                y = i === _.kM.VIRTUAL_CURRENCY,
                S = null != a && g.has(a),
                I = (t = !!y || (!!S && !0 !== s && c)),
                A = null != n ? n[0] : void 0,
                [x, P] = (0, l.useState)(null),
                [v, R] = (0, l.useState)(null),
                [T, b] = (0, l.useState)(I),
                M = (0, l.useRef)(!1),
                k = (0, l.useCallback)(
                    async (e) => {
                        let { skuId: t } = e;
                        (b(!0), R(null));
                        try {
                            let e = null != r && (0, p.Fs)(r),
                                n = await (0, h.fS)({
                                    skuId: t,
                                    paymentGateway: i,
                                    loadId: u,
                                    testMode: e,
                                    promotionIdOverride: m.A.getPromotionIdOverride(),
                                });
                            (P(n), null != o && o(n));
                        } catch (n) {
                            let e = d.r.report(
                                { site: "order_create", extra: { skuId: t, paymentGateway: String(i), loadId: u } },
                                n,
                            );
                            (C.default.track(E.HAw.PAYMENT_FLOW_ERROR, {
                                load_id: u,
                                sku_id: t,
                                payment_gateway: i,
                                checkout_flow: a,
                                error_message: e.message,
                                crashed: !1,
                            }),
                                R(e));
                        } finally {
                            b(!1);
                        }
                    },
                    [r, i, a, u, o],
                ),
                L = (0, l.useCallback)(() => {
                    null != A && k({ skuId: A });
                }, [A, k]);
            return (
                (0, l.useEffect)(() => {
                    t && null != A && (null != x || null != v || M.current || ((M.current = !0), k({ skuId: A })));
                }, [A, t, x, k, v]),
                {
                    order: x,
                    isCreateOrderLoading: T,
                    createOrderError: v,
                    retryCreateOrder: L,
                    shouldBlockOnOrderCreation: I,
                    isOrderCreationEnabled: t,
                }
            );
        })({
            skuIDs: n,
            applicationId: i,
            paymentGateway: a,
            checkoutFlow: y,
            isGift: S,
            loadId: t,
            onOrderCreated: x,
        }),
        j = l.useMemo(() => ({ order: T, isOrderCreationEnabled: N }), [T, N]);
    if (L) {
        if (b) return (0, r.jsx)(P, { renderModalProps: v, children: (0, r.jsx)(c.A, {}) });
        else if (null != M)
            return (0, r.jsx)(P, {
                renderModalProps: v,
                children: (0, r.jsxs)(s.B, {
                    gap: 16,
                    align: "start",
                    children: [
                        (0, r.jsx)(u.E, { variant: "body-md/normal", children: M.getUserFacingMessage() }),
                        (0, r.jsx)(o.$, { text: I.intl.string(I.t["7NqTJn"]), onClick: k }),
                    ],
                }),
            });
    }
    return (0, r.jsx)(A.Provider, { value: j, children: R });
}
