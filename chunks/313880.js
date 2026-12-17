var t = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    i = n(834730),
    r = n(447215),
    c = n(435470),
    d = n(146587),
    o = n(422256);
n.d(
    s,
    {},
    {
        A: function (e) {
            let { message: s, channel: n, renderColon: l, hasUnreads: u } = e,
                { user: m, author: h } = (0, c.kn)(n),
                x = h?.nick ?? m?.username ?? "",
                g = (0, r.P)({
                    user: s?.author,
                    channelId: n.id,
                    guildId: n.guild_id,
                    messageId: s?.id,
                    stopPropagation: !0,
                    ariaLabel: d.intl.formatToPlainString(d.t.CSIeU1, { name: x }),
                })(h ?? void 0)(x, n.id);
            return (0, t.jsxs)(i.E, {
                tag: "span",
                className: a()(o.c, { [o.p]: u }),
                variant: "body-sm/semibold",
                children: [g, !0 === l ? ": " : null],
            });
        },
    },
);
