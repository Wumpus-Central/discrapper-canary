var i = n(477900);
n(582128);
var s = n(503698),
    a = n.n(s),
    c = n(462887),
    r = n(862482),
    o = n(597770),
    l = n(736653),
    p = n(688810),
    d = n(620301),
    u = n(485140),
    N = n(682901),
    T = n(652215),
    b = n(146587),
    h = n(828399);
function k(t) {
    return t === N.pe.TIER_0 ? b.intl.string(b.t.rk4Uu8) : b.intl.string(b.t.Ve9Ge6);
}
n.d(
    e,
    {},
    {
        A: function (t) {
            let {
                    className: e,
                    textOptions: n,
                    color: s,
                    look: N,
                    hideIcon: b,
                    subscriptionTier: m,
                    premiumModalAnalyticsLocation: C,
                    giftMessage: g,
                    onClick: j,
                } = t,
                x = (0, l.Ay)(),
                f = k(m),
                { analyticsLocations: A } = (0, p.Ay)(),
                { openGiftModal: D } = (0, d.$)({
                    giftRecipient: null,
                    analyticsLocations: A,
                    analyticsObject: { object: T.ZSU.BUTTON_CTA, objectType: T.btD.GIFT, ...C },
                    giftMessage: g,
                    subscriptionTier: m,
                    location: "gift-button",
                }),
                I = (0, u.Y)();
            return (0, i.jsxs)(r.$n, {
                "data-migration-pending": !0,
                innerClassName: h.Nq,
                color: s ?? ((0, c.M)(x) ? r.XD.WHITE : r.XD.BRAND),
                look: N ?? r.pR.OUTLINED,
                className: a()(e, h.xP),
                onClick: (t) =>
                    I(() => {
                        (D(), j?.(t));
                    }),
                children: [
                    !b && (0, i.jsx)(o.GiftIcon, { size: "md", color: "currentColor", className: h.ez }),
                    (0, i.jsx)("span", { className: a()(h._d, n?.textClassName), children: n?.textOverride ?? f }),
                ],
            });
        },
        U: k,
    },
);
