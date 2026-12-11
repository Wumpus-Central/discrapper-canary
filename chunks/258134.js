var a = n(477900),
    e = n(855986),
    r = n(617020),
    o = n(116833),
    p = n(71393),
    c = n(652180),
    l = n(146587);
n.d(
    i,
    {},
    {
        default: function (t) {
            let { game: i, guildId: n, gameOrganizationName: s, displayNoun: u, ...d } = t,
                m = (0, e.bG)([p.A], () => p.A.getGuild(n));
            return (0, a.jsx)(r.k, {
                ...d,
                graphic: {
                    type: "dynamic",
                    component: o.DynamicGraphicComponent.GAME_ORGANIZATION_LINK_SUCCESS,
                    props: { game: i, guild: m },
                },
                title: l.intl.formatToPlainString(c.default.LicF4i, { gameOrganizationName: s }),
                subtitle: l.intl.formatToPlainString(c.default.kD0uzP, { displayNoun: u, gameName: i.name }),
                actions: [{ text: l.intl.string(l.t["NX+WJN"]), variant: "primary", onClick: d.onClose }],
            });
        },
    },
);
