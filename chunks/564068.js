var i = n(477900);
n(582128);
var l = n(613412),
    s = n(855986),
    r = n(462887),
    a = n(939249),
    o = n(789645),
    c = n(696986),
    u = n(534514),
    d = n(834730),
    m = n(736653),
    f = n(793574),
    h = n(688810),
    g = n(139286),
    E = n(976860),
    I = n(71393),
    p = n(384684),
    A = n(985242),
    x = n(652215),
    y = n(746080),
    j = n(792996),
    _ = n(196404);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { onClose: N, guildId: C, emojiId: S } = e,
                b = ((t = (0, m.Ay)()), (0, r.q)(t) ? n(454333) : n(674463)),
                { analyticsLocations: v } = (0, h.Ay)(f.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_PICKER_UPSELL);
            (0, g.A)({
                type: l.ImpressionTypes.MODAL,
                name: l.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
                properties: { location_stack: v, emoji_guild_id: C, emoji_id: S ?? null },
            });
            let O = (0, s.bG)([I.A], () => I.A.getGuild(C)),
                R = (0, s.bG)([p.A], () => null != C && p.A.getUserSubscriptionRoles(C).size > 0),
                T = R ? j.intl.string(j.t.GoLM9z) : j.intl.formatToPlainString(j.t["h0u/Hi"], { serverName: O?.name }),
                k = R ? j.intl.string(j.t.PjZ7Db) : j.intl.string(j.t.p8FG1D);
            return (0, i.jsxs)("div", {
                className: _.kL,
                children: [
                    (0, i.jsx)("div", { className: _.Tp }),
                    (0, i.jsxs)("div", {
                        className: _.Qs,
                        children: [
                            (0, i.jsx)(a.D, {
                                className: _.b,
                                "aria-label": j.intl.string(j.t.cpT0Cq),
                                onClick: N,
                                children: (0, i.jsx)(o.XSmallIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-label": j.intl.string(j.t.cpT0Cq),
                                    className: _.yP,
                                }),
                            }),
                            (0, i.jsx)("img", { alt: "", src: b, className: _.Tn }),
                            (0, i.jsx)(c.h, { size: 22 }),
                            (0, i.jsx)(u.D, {
                                color: "text-strong",
                                variant: "heading-lg/semibold",
                                className: _.wx,
                                children: j.intl.string(j.t.cBjkcx),
                            }),
                            (0, i.jsx)(c.h, { size: 4 }),
                            (0, i.jsx)(d.E, {
                                color: "text-default",
                                variant: "body-md/normal",
                                className: _.h_,
                                children: T,
                            }),
                            (0, i.jsx)(c.h, { size: 24 }),
                            (0, i.jsx)(A.A, {
                                text: k,
                                onClick: function () {
                                    (0, E.pX)(x.BVt.CHANNEL(C, y.VV.ROLE_SUBSCRIPTIONS), { sourceLocationStack: v });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
