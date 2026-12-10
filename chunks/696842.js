var i = t(477900);
t(582128);
var l = t(284009),
    s = t.n(l),
    r = t(855986),
    a = t(43990),
    o = t(698441),
    c = t(520006),
    u = t(71393),
    d = t(576705),
    A = t(652215),
    h = t(792996);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    stream: n,
                    applicationId: t,
                    channel: l,
                    exitFullScreen: m,
                    appContext: g,
                    analyticsLocation: C,
                    className: x,
                    size: p = "sm",
                } = e,
                f = l?.getGuildId(),
                E = l?.id,
                I = (0, r.bG)([u.A], () => (null != f ? u.A.getGuild(f) : null), [f]),
                j = (0, r.bG)([o.Ay], () => o.Ay.getActiveEventByChannel(E), [E]);
            if (!(null != I && null != l && d.A.can(A.xBc.CREATE_INSTANT_INVITE, l))) return null;
            let v = h.intl.string(h.t.VINpSK);
            return (
                null != n ? (v = h.intl.string(h.t["6VQaqd"])) : null != t && (v = h.intl.string(h.t["OzOM/q"])),
                (0, i.jsx)("div", {
                    className: x,
                    children: (0, i.jsx)(a.$, {
                        size: p,
                        variant: "secondary",
                        text: v,
                        onClick: () => {
                            (s()(null != I, "guild cannot be null"),
                                s()(null != l, "channel cannot be null"),
                                (0, c.X)({
                                    guild: I,
                                    channel: l,
                                    streamUserId: n?.ownerId,
                                    applicationId: t,
                                    appContext: g,
                                    exitFullScreen: m,
                                    analyticsLocation: C,
                                    guildScheduledEvent: j,
                                    source: A.PE1.STAGE_CHANNEL,
                                }));
                        },
                    }),
                })
            );
        },
    },
);
