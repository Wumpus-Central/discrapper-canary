var i = n(477900);
n(582128);
var s = n(613412),
    l = n(855986),
    r = n(462887),
    o = n(939249),
    a = n(789645),
    c = n(696986),
    u = n(534514),
    d = n(834730),
    m = n(736653),
    E = n(793574),
    f = n(688810),
    I = n(139286),
    g = n(976860),
    h = n(71393),
    A = n(384684),
    p = n(985242),
    N = n(652215),
    _ = n(746080),
    C = n(792996),
    j = n(196404);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                { onClose: y, guildId: x, emojiId: S } = e,
                O = ((t = (0, m.Ay)()), (0, r.q)(t) ? n(454333) : n(674463)),
                { analyticsLocations: b } = (0, f.Ay)(E.A.GUILD_ROLE_SUBSCRIPTION_EMOJI_PICKER_UPSELL);
            (0, I.A)({
                type: s.ImpressionTypes.MODAL,
                name: s.ImpressionNames.ROLE_SUBSCRIPTION_EMOJI_UPSELL,
                properties: { location_stack: b, emoji_guild_id: x, emoji_id: S ?? null },
            });
            let v = (0, l.bG)([h.A], () => h.A.getGuild(x)),
                T = (0, l.bG)([A.A], () => null != x && A.A.getUserSubscriptionRoles(x).size > 0),
                R = T ? C.intl.string(C.t.GoLM9z) : C.intl.formatToPlainString(C.t["h0u/Hi"], { serverName: v?.name }),
                L = T ? C.intl.string(C.t.PjZ7Db) : C.intl.string(C.t.p8FG1D);
            return (0, i.jsxs)("div", {
                className: j.kL,
                children: [
                    (0, i.jsx)("div", { className: j.Tp }),
                    (0, i.jsxs)("div", {
                        className: j.Qs,
                        children: [
                            (0, i.jsx)(o.D, {
                                className: j.b,
                                "aria-label": C.intl.string(C.t.cpT0Cq),
                                onClick: y,
                                children: (0, i.jsx)(a.XSmallIcon, {
                                    size: "xs",
                                    color: "currentColor",
                                    "aria-label": C.intl.string(C.t.cpT0Cq),
                                    className: j.yP,
                                }),
                            }),
                            (0, i.jsx)("img", { alt: "", src: O, className: j.Tn }),
                            (0, i.jsx)(c.h, { size: 22 }),
                            (0, i.jsx)(u.D, {
                                color: "text-strong",
                                variant: "heading-lg/semibold",
                                className: j.wx,
                                children: C.intl.string(C.t.cBjkcx),
                            }),
                            (0, i.jsx)(c.h, { size: 4 }),
                            (0, i.jsx)(d.E, {
                                color: "text-default",
                                variant: "body-md/normal",
                                className: j.h_,
                                children: R,
                            }),
                            (0, i.jsx)(c.h, { size: 24 }),
                            (0, i.jsx)(p.A, {
                                text: L,
                                onClick: function () {
                                    (0, g.pX)(N.BVt.CHANNEL(x, _.VV.ROLE_SUBSCRIPTIONS), { sourceLocationStack: b });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
