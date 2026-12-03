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
    E = n(688810),
    h = n(139286),
    g = n(976860),
    I = n(71393),
    p = n(384684),
    A = n(985242),
    _ = n(652215),
    y = n(746080),
    x = n(792996),
    N = n(196404);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { onClose: j, guildId: C, emojiId: S } = e,
                v = ((t = (0, m.Ay)()), (0, r.q)(t) ? n(454333) : n(674463)),
                { analyticsLocations: b } = (0, E.Ay)(f.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_PICKER_UPSELL);
            (0, h.A)({
                type: s.ImpressionTypes.MODAL,
                name: s.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
                properties: { location_stack: b, emoji_guild_id: C, emoji_id: S ?? null },
            });
            let O = (0, l.bG)([I.A], () => I.A.getGuild(C)),
                T = (0, l.bG)([p.A], () => null != C && p.A.getUserSubscriptionRoles(C).size > 0),
                R = T ? x.intl.string(x.t.GoLM9z) : x.intl.formatToPlainString(x.t["h0u/Hi"], { serverName: O?.name }),
                L = T ? x.intl.string(x.t.PjZ7Db) : x.intl.string(x.t.p8FG1D);
            return (0, i.jsxs)("div", {
                className: N.kL,
                children: [
                    (0, i.jsx)("div", { className: N.Tp }),
                    (0, i.jsxs)("div", {
                        className: N.Qs,
                        children: [
                            (0, i.jsx)(a.D, {
                                className: N.b,
                                "aria-label": x.intl.string(x.t.cpT0Cq),
                                onClick: j,
                                children: (0, i.jsx)(o.XSmallIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-label": x.intl.string(x.t.cpT0Cq),
                                    className: N.yP,
                                }),
                            }),
                            (0, i.jsx)("img", { alt: "", src: v, className: N.Tn }),
                            (0, i.jsx)(c.h, { size: 22 }),
                            (0, i.jsx)(u.D, {
                                color: "text-strong",
                                variant: "heading-lg/semibold",
                                className: N.wx,
                                children: x.intl.string(x.t.cBjkcx),
                            }),
                            (0, i.jsx)(c.h, { size: 4 }),
                            (0, i.jsx)(d.E, {
                                color: "text-default",
                                variant: "body-md/normal",
                                className: N.h_,
                                children: R,
                            }),
                            (0, i.jsx)(c.h, { size: 24 }),
                            (0, i.jsx)(A.A, {
                                text: L,
                                onClick: function () {
                                    (0, g.pX)(_.BVt.CHANNEL(C, y.VV.ROLE_SUBSCRIPTIONS), { sourceLocationStack: b });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
