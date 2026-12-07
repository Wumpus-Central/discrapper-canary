var i = n(477900);
n(582128);
var l = n(206248),
    s = n(403581),
    r = n(423814),
    a = n(77528),
    o = n(957389),
    c = n(448645),
    u = n(652215),
    d = n(682901),
    m = n(792996);
let f = { object: u.ZSU.BUTTON_CTA, section: u.JJy.SUPER_REACTION_PICKER };
n.d(
    t,
    {},
    {
        A: function (e) {
            let { targetElementRef: t, shouldShow: n, onDismiss: u } = e,
                h = m.intl.string(m.t.eikz43),
                g = (0, a.V)(),
                E = (0, r.O)(),
                I = g?.subscriptionTrial,
                p = null != I || null != E,
                A = I?.skuId ?? d.pe.TIER_2,
                x = p
                    ? null != E
                        ? m.intl.formatToPlainString(m.t.bkQ4bH, { percent: E.discount.amount })
                        : (0, c.FY)({ intervalType: I?.interval, intervalCount: I?.intervalCount })
                    : m.intl.string(m.t.sEAnVH);
            return (0, i.jsx)(o.A, {
                subscriptionTier: A,
                premiumModalAnalyticsLocation: f,
                onSubscribeModalClose: (e) => {
                    e && u();
                },
                children: (e) => {
                    let { onClick: r } = e;
                    return (0, i.jsx)(l.H, {
                        targetElementRef: t,
                        shouldShow: n,
                        onRequestClose: u,
                        position: "bottom",
                        assetUrl: "https://cdn.discordapp.com/assets/22_211_SuperReactions_GTM_Hero_v09.mp4",
                        disableMediaViewer: !0,
                        badge: p ? { type: "free_trial", variant: "expressive" } : void 0,
                        title: m.intl.string(m.t.N4SCJ0),
                        body: h,
                        action: { text: x, variant: "expressive", icon: s.NitroWheelIcon, onClick: r },
                    });
                },
            });
        },
    },
);
