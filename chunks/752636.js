var a = i(477900),
    n = i(582128),
    l = i(143413),
    r = i(549587);
let s = n.memo(r.Ay);
i.d(
    t,
    {},
    {
        A: function (e) {
            let {
                message: t,
                channel: i,
                author: n,
                compact: r,
                animateAvatar: o,
                guildId: d,
                isGroupStart: m = !0,
                roleIcon: c,
                hideTimestamp: u,
                hideGuildTag: h,
                preview: g,
                avatarDecorationOverride: p,
                avatarOverride: _,
                usernameClassName: I,
            } = e;
            return !(0, l.A)(t) && (m || r)
                ? (0, a.jsx)(s, {
                      message: t,
                      channel: i,
                      author: n,
                      guildId: d,
                      compact: r,
                      animate: o,
                      roleIcon: c,
                      hideTimestamp: u,
                      hideGuildTag: h,
                      preview: g,
                      avatarDecorationOverride: p,
                      avatarOverride: _,
                      usernameClassName: I,
                  })
                : void 0;
        },
    },
);
