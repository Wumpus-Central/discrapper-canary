n(321073);
var i = n(477900),
    d = n(582128),
    l = n(855986),
    u = n(477782),
    r = n(308528),
    a = n(287912),
    s = n(966608),
    c = n(855687),
    o = n(734057),
    A = n(808728),
    h = n(71393),
    I = n(576705),
    C = n(994500),
    f = n(711014),
    g = n(287809),
    E = n(652215),
    T = n(146587);
function _(e, t) {
    r.default.ensurePrivateChannel(e).then((e) => {
        null != o.A.getChannel(e) && s.A.sendInvite(e, t, "context_menu", { source: E.PE1.GUILD_CONTEXT_MENU });
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { user: t, guildId: n, onAction: r } = e,
                s = (0, l.bG)([g.default], () => g.default.getCurrentUser(), []),
                o = (0, l.yK)(
                    [f.Ay, h.A, I.A],
                    () => {
                        let e = f.Ay.getFlattenedGuildIds(),
                            t = [];
                        return (
                            e.forEach((e) => {
                                let i = h.A.getGuild(e);
                                null != i && (0, c.K)(I.A, i) && i.id !== n && t.push(i);
                            }),
                            t
                        );
                    },
                    [n],
                ),
                [p, v] = d.useState({});
            return s?.id === t.id || t.bot || 0 === o.length || C.A.isBlockedOrIgnored(t.id)
                ? null
                : (0, i.jsx)(u.Dr, {
                      id: "invite-to-server",
                      label: T.intl.string(T.t.Sd8Ixw),
                      children: o.map((e) =>
                          p[e.id]
                              ? (0, i.jsx)(u.Dr, { id: e.id, disabled: !0, label: T.intl.string(T.t.PuLLzP) }, e.id)
                              : (0, i.jsx)(
                                    u.Dr,
                                    {
                                        id: e.id,
                                        label: e.name,
                                        action: () => {
                                            (r?.(),
                                                (function (e, t) {
                                                    let n = A.A.getDefaultChannel(
                                                        e.id,
                                                        !0,
                                                        E.xBc.CREATE_INSTANT_INVITE,
                                                    );
                                                    if (null != n) {
                                                        if (
                                                            (v({ ...p, [e.id]: !0 }),
                                                            !I.A.can(E.xBc.CREATE_INSTANT_INVITE, e) &&
                                                                null != e.vanityURLCode)
                                                        )
                                                            return _(t, e.vanityURLCode);
                                                        a.Ay.createInvite(
                                                            n.id,
                                                            { max_uses: 1, unique: !0 },
                                                            "User Invite Context Menu",
                                                        ).then((e) => _(t, e.code));
                                                    }
                                                })(e, t.id));
                                        },
                                    },
                                    e.id,
                                ),
                      ),
                  });
        },
    },
);
