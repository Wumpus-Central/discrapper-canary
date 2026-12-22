var i = n(477900);
n(582128);
var l = n(404598),
    s = n(855986),
    r = n(462887),
    o = n(939249),
    a = n(789645),
    c = n(696986),
    u = n(534514),
    d = n(834730),
    m = n(736653),
    f = n(793574),
    g = n(688810),
    h = n(139286),
    E = n(976860),
    p = n(71393),
    I = n(384684),
    A = n(985242),
    y = n(652215),
    x = n(746080),
    S = n(146587),
    j = n(196404);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { onClose: C, guildId: _, emojiId: N } = e,
                v = ((t = (0, m.Ay)()), (0, r.q)(t) ? n(454333) : n(674463)),
                { analyticsLocations: b } = (0, g.Ay)(f.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_PICKER_UPSELL);
            (0, h.A)({
                type: l.ImpressionTypes.MODAL,
                name: l.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
                properties: { location_stack: b, emoji_guild_id: _, emoji_id: N ?? null },
            });
            let R = (0, s.bG)([p.A], () => p.A.getGuild(_)),
                O = (0, s.bG)([I.A], () => null != _ && I.A.getUserSubscriptionRoles(_).size > 0),
                T = O ? S.intl.string(S.t.GoLM9z) : S.intl.formatToPlainString(S.t["h0u/Hi"], { serverName: R?.name }),
                k = O ? S.intl.string(S.t.PjZ7Db) : S.intl.string(S.t.p8FG1D);
            return (0, i.jsxs)("div", {
                className: j.kL,
                children: [
                    (0, i.jsx)("div", { className: j.Tp }),
                    (0, i.jsxs)("div", {
                        className: j.Qs,
                        children: [
                            (0, i.jsx)(o.D, {
                                className: j.b,
                                "aria-label": S.intl.string(S.t.cpT0Cq),
                                onClick: C,
                                children: (0, i.jsx)(a.XSmallIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-label": S.intl.string(S.t.cpT0Cq),
                                    className: j.yP,
                                }),
                            }),
                            (0, i.jsx)("img", { alt: "", src: v, className: j.Tn }),
                            (0, i.jsx)(c.h, { size: 22 }),
                            (0, i.jsx)(u.D, {
                                color: "text-strong",
                                variant: "heading-lg/semibold",
                                className: j.wx,
                                children: S.intl.string(S.t.cBjkcx),
                            }),
                            (0, i.jsx)(c.h, { size: 4 }),
                            (0, i.jsx)(d.E, {
                                color: "text-default",
                                variant: "body-md/normal",
                                className: j.h_,
                                children: T,
                            }),
                            (0, i.jsx)(c.h, { size: 24 }),
                            (0, i.jsx)(A.A, {
                                text: k,
                                onClick: function () {
                                    (0, E.pX)(y.BVt.CHANNEL(_, x.VV.ROLE_SUBSCRIPTIONS), { sourceLocationStack: b });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
