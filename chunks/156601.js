var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(855986),
    s = n(462887),
    o = n(289873),
    c = n(834730),
    u = n(534514),
    m = n(736653),
    d = n(97352),
    g = n(448645),
    I = n(682901),
    x = n(658859);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    subscriptionTier: t,
                    interval: n = I.WT.MONTH,
                    className: i,
                    isGift: T = !1,
                    variant: f,
                    priceOptions: p,
                    isApplicationHome: h,
                    color: E,
                    enablePremiumBrandRefresh: A,
                } = e,
                v = (0, a.bG)([d.A], () => d.A.isLoadedForSKUs([t])),
                R = (0, s.q)((0, m.Ay)());
            if (!v) return (0, r.jsx)(o.y, { type: o.y.Type.PULSING_ELLIPSIS, className: x.xB });
            let P = d.A.getForSkuAndInterval((0, g.mH)(t), n),
                j = null != P ? (0, g.sS)(P, p, !1, T) : null;
            if (A) {
                let e = n === I.WT.YEAR;
                return (0, r.jsxs)("div", {
                    children: [
                        (0, r.jsx)(c.E, {
                            variant: e ? "heading-sm/semibold" : "heading-xxl/semibold",
                            color: e ? "text-muted" : R ? "text-strong" : "text-overlay-light",
                            tag: "span",
                            children: (0, r.jsx)("span", { children: j }),
                        }),
                        (0, r.jsxs)(c.E, {
                            variant: "body-xs/medium",
                            tag: "span",
                            color: "text-muted",
                            children: ["/", (0, g.FJ)(n)],
                        }),
                    ],
                });
            }
            return (0, r.jsx)(u.D, {
                color: E ?? (h ? "none" : "text-overlay-light"),
                variant: f ?? "heading-sm/medium",
                className: l()(x.SW, i),
                children: (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("span", { className: h ? void 0 : x.q9, children: j }), " / ", (0, g.FJ)(n)],
                }),
            });
        },
    },
);
