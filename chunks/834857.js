var i = t(477900);
t(582128);
var l = t(477782),
    s = t(241541),
    r = t(283973),
    a = t(267102),
    o = t(520006),
    c = t(576705),
    u = t(652215),
    d = t(146587);
t.d(
    n,
    {},
    {
        A: function (e, n, t, A) {
            let h = { streamUserId: t, channel: e, applicationId: A, appContext: (0, a.Us)() };
            function m() {
                null != n &&
                    e.type === u.rbe.GUILD_VOICE &&
                    (0, o.X)({ guild: n, source: u.PE1.VOICE_CHANNEL_CALL_MENU_ITEM, ...h });
            }
            return null != A
                ? (0, i.jsx)(l.Dr, {
                      id: "invite-to-stream",
                      label: d.intl.string(d.t["OzOM/q"]),
                      action: m,
                      icon: s.GroupPlusIcon,
                      leadingAccessory: { type: "icon", icon: s.GroupPlusIcon },
                  })
                : null != n && null != e && c.A.can(u.xBc.CREATE_INSTANT_INVITE, e)
                  ? (0, i.jsx)(l.Dr, {
                        id: "invite-friends",
                        label: d.intl.string(d.t["EE+P0H"]),
                        action: m,
                        icon: r.UserPlusIcon,
                        leadingAccessory: { type: "icon", icon: r.UserPlusIcon },
                    })
                  : null;
        },
    },
);
