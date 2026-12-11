var c = d(477900),
    l = d(149468),
    t = d(990474),
    a = d(129230),
    s = d(183555),
    u = d(244295),
    e = d(900179),
    r = d(652215),
    h = d(146587),
    p = d(915008);
d.d(
    n,
    {},
    {
        A: function (i) {
            let { applicationId: n, commandIds: d, guildId: A, channel: _, onClick: o } = i,
                { trackUserProfileAction: C } = (0, s.NJ)(),
                { commands: k } = (0, u.A)(_, n, d);
            if (null == k || 0 === k.length) return null;
            function P(i) {
                (o?.(),
                    C({ action: "PRESS_APP_COMMAND" }),
                    a.default.track(r.HAw.POPULAR_APPLICATION_COMMAND_CLICKED, {
                        application_id: n,
                        command_id: i,
                        guild_id: A,
                        ...(0, l.Ou)(_.id),
                    }));
            }
            return (0, c.jsx)(e.A, {
                heading: h.intl.string(h.t["0hKkS+"]),
                children: (0, c.jsx)("ul", {
                    className: p.p,
                    children: k.map((i) =>
                        (0, c.jsx)("li", { children: (0, c.jsx)(t.Oh, { command: i, onClick: P }) }, i.id),
                    ),
                }),
            });
        },
    },
);
