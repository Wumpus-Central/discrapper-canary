var i = n(477900);
n(582128);
var s = n(613412),
    l = n(855986),
    r = n(462887),
    a = n(939249),
    o = n(789645),
    c = n(696986),
    u = n(534514),
    d = n(834730),
    m = n(736653),
    f = n(793574),
    g = n(688810),
    E = n(139286),
    h = n(976860),
    I = n(71393),
    p = n(384684),
    A = n(985242),
    x = n(652215),
    y = n(746080),
    _ = n(792996),
    j = n(196404);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { onClose: N, guildId: C, emojiId: S } = e,
                b = ((t = (0, m.Ay)()), (0, r.q)(t) ? n(454333) : n(674463)),
                { analyticsLocations: v } = (0, g.Ay)(f.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_PICKER_UPSELL);
            (0, E.A)({
                type: s.ImpressionTypes.MODAL,
                name: s.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
                properties: { location_stack: v, emoji_guild_id: C, emoji_id: S ?? null },
            });
            let O = (0, l.bG)([I.A], () => I.A.getGuild(C)),
                T = (0, l.bG)([p.A], () => null != C && p.A.getUserSubscriptionRoles(C).size > 0),
                R = T ? _.intl.string(_.t.GoLM9z) : _.intl.formatToPlainString(_.t["h0u/Hi"], { serverName: O?.name }),
                L = T ? _.intl.string(_.t.PjZ7Db) : _.intl.string(_.t.p8FG1D);
            return (0, i.jsxs)("div", {
                className: j.kL,
                children: [
                    (0, i.jsx)("div", { className: j.Tp }),
                    (0, i.jsxs)("div", {
                        className: j.Qs,
                        children: [
                            (0, i.jsx)(a.D, {
                                className: j.b,
                                "aria-label": _.intl.string(_.t.cpT0Cq),
                                onClick: N,
                                children: (0, i.jsx)(o.XSmallIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-label": _.intl.string(_.t.cpT0Cq),
                                    className: j.yP,
                                }),
                            }),
                            (0, i.jsx)("img", { alt: "", src: b, className: j.Tn }),
                            (0, i.jsx)(c.h, { size: 22 }),
                            (0, i.jsx)(u.D, {
                                color: "text-strong",
                                variant: "heading-lg/semibold",
                                className: j.wx,
                                children: _.intl.string(_.t.cBjkcx),
                            }),
                            (0, i.jsx)(c.h, { size: 4 }),
                            (0, i.jsx)(d.E, {
                                color: "text-default",
                                variant: "body-md/normal",
                                className: j.h_,
                                children: R,
                            }),
                            (0, i.jsx)(c.h, { size: 24 }),
                            (0, i.jsx)(A.A, {
                                text: L,
                                onClick: function () {
                                    (0, h.pX)(x.BVt.CHANNEL(C, y.VV.ROLE_SUBSCRIPTIONS), { sourceLocationStack: v });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
