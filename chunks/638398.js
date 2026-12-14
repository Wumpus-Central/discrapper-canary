n.d(t, { rV: () => v, _5: () => P });
var l = n(477900),
    r = n(582128),
    i = n(20742),
    a = n(430993),
    s = n(331322),
    u = n(834730),
    c = n(43990),
    o = n(534479),
    d = n(708146),
    p = n(977445),
    h = n(624210),
    f = n(41793),
    m = n(937427),
    C = n(129230),
    y = n(120700),
    _ = n(652215),
    E = n(818348);
let g = new Set([y.C.COLLECTIBLES_CHECKOUT, y.C.SLAYER_STOREFRONT_CHECKOUT]);
var S = n(169797),
    I = n(146587);
let A = r.createContext({ order: null, isOrderCreationEnabled: !1 });
function P() {
    return r.useContext(A);
}
function x(e) {
    let { renderModalProps: t, children: n } = e,
        r = (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(i.rQ, {}), (0, l.jsx)(a.c, { children: n })] });
    return null != t ? (0, l.jsx)(S.Jg, { ...t, children: r }) : r;
}
function v(e) {
    let {
            loadId: t,
            skuIDs: n,
            applicationId: i,
            paymentGateway: a,
            checkoutFlow: y,
            isGift: S,
            onOrderCreated: P,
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
                    applicationId: l,
                    paymentGateway: i,
                    checkoutFlow: a,
                    isGift: s,
                    loadId: u,
                    onOrderCreated: c,
                } = e,
                o = f.A.useConfig({ location: "payment_modal" }).enabled,
                y = i === E.kM.VIRTUAL_CURRENCY,
                S = null != a && g.has(a),
                I = (t = !!y || (!!S && !0 !== s && o)),
                A = null != n ? n[0] : void 0,
                [P, x] = (0, r.useState)(null),
                [v, R] = (0, r.useState)(null),
                [T, b] = (0, r.useState)(I),
                M = (0, r.useRef)(!1),
                k = (0, r.useCallback)(
                    async (e) => {
                        let { skuId: t } = e;
                        (b(!0), R(null));
                        try {
                            let e = null != l && (0, p.Fs)(l),
                                n = await (0, h.fS)({
                                    skuId: t,
                                    paymentGateway: i,
                                    loadId: u,
                                    testMode: e,
                                    promotionIdOverride: m.A.getPromotionIdOverride(),
                                });
                            (x(n), null != c && c(n));
                        } catch (n) {
                            let e = d.r.report(
                                { site: "order_create", extra: { skuId: t, paymentGateway: String(i), loadId: u } },
                                n,
                            );
                            (C.default.track(_.HAw.PAYMENT_FLOW_ERROR, {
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
                    [l, i, a, u, c],
                ),
                L = (0, r.useCallback)(() => {
                    null != A && k({ skuId: A });
                }, [A, k]);
            return (
                (0, r.useEffect)(() => {
                    t && null != A && (null != P || null != v || M.current || ((M.current = !0), k({ skuId: A })));
                }, [A, t, P, k, v]),
                {
                    order: P,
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
            onOrderCreated: P,
        }),
        j = r.useMemo(() => ({ order: T, isOrderCreationEnabled: N }), [T, N]);
    if (L) {
        if (b) return (0, l.jsx)(x, { renderModalProps: v, children: (0, l.jsx)(o.A, {}) });
        else if (null != M)
            return (0, l.jsx)(x, {
                renderModalProps: v,
                children: (0, l.jsxs)(s.B, {
                    gap: 16,
                    align: "start",
                    children: [
                        (0, l.jsx)(u.E, { variant: "body-md/normal", children: M.getUserFacingMessage() }),
                        (0, l.jsx)(c.$, { text: I.intl.string(I.t["7NqTJn"]), onClick: k }),
                    ],
                }),
            });
    }
    return (0, l.jsx)(A.Provider, { value: j, children: R });
}
