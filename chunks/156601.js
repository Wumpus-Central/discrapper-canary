var r = n(477900);
n(582128);
var l = n(503698),
    i = n.n(l),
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
                    className: l,
                    isGift: T = !1,
                    variant: f,
                    priceOptions: p,
                    isApplicationHome: h,
                    color: A,
                    enablePremiumBrandRefresh: E,
                } = e,
                P = (0, a.bG)([d.A], () => d.A.isLoadedForSKUs([t])),
                v = (0, s.q)((0, m.Ay)());
            if (!P) return (0, r.jsx)(o.y, { type: o.y.Type.PULSING_ELLIPSIS, className: x.xB });
            let R = d.A.getForSkuAndInterval((0, g.mH)(t), n),
                j = null != R ? (0, g.sS)(R, p, !1, T) : null;
            if (E) {
                let e = n === I.WT.YEAR;
                return (0, r.jsxs)("div", {
                    children: [
                        (0, r.jsx)(c.E, {
                            variant: e ? "heading-sm/semibold" : "heading-xxl/semibold",
                            color: e ? "text-muted" : v ? "text-strong" : "text-overlay-light",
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
                color: A ?? (h ? "none" : "text-overlay-light"),
                variant: f ?? "heading-sm/medium",
                className: i()(x.SW, l),
                children: (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("span", { className: h ? void 0 : x.q9, children: j }), " / ", (0, g.FJ)(n)],
                }),
            });
        },
    },
);
