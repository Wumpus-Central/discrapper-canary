var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(38021),
    o = n(366010),
    d = n(834730),
    c = n(465794),
    u = n(326616),
    _ = n(463057),
    E = n(652215),
    A = n(682901),
    f = n(792996),
    h = n(212e3);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onNitroClick: t } = e,
                { theme: n } = (0, l.wR)(),
                a = (0, u.A)({ location: "soundboard_quick_access_cta", fallback: f.intl.string(f.t.pj0XBN) }),
                I = r.useMemo(
                    () => f.intl.format(f.t["tw/SSq"], { nitroTierName: (0, _.Dd)(A.PremiumTypes.TIER_2), onClick: t }),
                    [t],
                ),
                p = (0, i.jsx)(c.A, {
                    size: "sm",
                    variantOverride: (0, o.q)(n) ? "primary" : void 0,
                    subscriptionTier: A.pe.TIER_2,
                    buttonTextOverride: a,
                    premiumModalAnalyticsLocation: {
                        section: E.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                        object: E.ZSU.BUTTON_CTA,
                    },
                });
            return (0, i.jsxs)("div", {
                className: s()(h.Du, h.D7, (0, o.q)(n) && h.B9),
                children: [
                    (0, i.jsx)(d.E, { variant: "body-sm/medium", color: "text-default", children: I }),
                    (0, o.q)(n) ? (0, i.jsx)("div", { className: h.xF, children: p }) : p,
                ],
            });
        },
    },
);
