var i = n(477900);
n(582128);
var l = n(517352),
    r = n(793574),
    a = n(920050),
    o = n(757036),
    s = n(933730),
    d = n(60163),
    c = n(677934),
    u = n(106750),
    m = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { targetElementRef: t, dismissPopover: n, children: f } = e,
                g = (0, o.L)(),
                { assetUrl: A } = (0, d.A)(l.oW.OUTBOUND_PROMOTION_POPOVER);
            return (0, i.jsx)(s.A, {
                targetElementRef: t,
                dismissPopover: n,
                title: m.intl.string(u.default.E1sPHw),
                body: [m.intl.string(u.default.yTYUJw)],
                assetUrl: null != A ? A : void 0,
                ctaType: g ? s.g.NAVIGATE_TO_PERK : s.g.OPEN_PAYMENT_MODAL,
                ctaTextOverride: g ? m.intl.string(c.default.vlafDc) : void 0,
                perkCardId: a.CODE_BLURPLE_CARD_ID,
                analyticsLocation: r.A.CODE_BLURPLE_PREMIUM_TAB_POPOVER,
                children: f,
            });
        },
    },
);
