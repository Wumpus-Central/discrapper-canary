var n = l(477900);
l(582128);
var i = l(765178),
    a = l(866665),
    s = l(408278),
    r = l(241326),
    c = l(183555),
    o = l(735321),
    d = l(146587);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { game: t, widgetType: l, className: u, onRemove: m } = e,
                { trackUserProfileEditAction: g } = (0, c.NJ)(),
                x = d.intl.string(d.t.HUvyDc);
            return (0, n.jsx)("div", {
                className: u,
                children: (0, n.jsx)(a.m, {
                    text: x,
                    ariaHidden: !0,
                    children: (0, n.jsx)(s.K, {
                        "aria-label": x,
                        icon: r.TrashIcon,
                        size: "sm",
                        variant: "overlay-secondary",
                        onClick: function () {
                            ((0, o.ef)(l, t.gameId),
                                i.O.announce(d.intl.string(d.t["08HmMj"])),
                                g({ action: "GAME_REMOVED", gameId: t.gameId, widgetEdited: l }),
                                m?.());
                        },
                    }),
                }),
            });
        },
    },
);
