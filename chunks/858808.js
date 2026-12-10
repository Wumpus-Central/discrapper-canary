var n = l(477900);
l(582128);
var i = l(765178),
    a = l(866665),
    s = l(408278),
    r = l(241326),
    o = l(183555),
    d = l(735321),
    c = l(792996);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { game: t, widgetType: l, className: u, onRemove: g } = e,
                { trackUserProfileEditAction: m } = (0, o.NJ)(),
                x = c.intl.string(c.t.HUvyDc);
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
                            ((0, d.ef)(l, t.gameId),
                                i.O.announce(c.intl.string(c.t["08HmMj"])),
                                m({ action: "GAME_REMOVED", gameId: t.gameId, widgetEdited: l }),
                                g?.());
                        },
                    }),
                }),
            });
        },
    },
);
