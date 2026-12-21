var t = n(477900);
n(582128);
var r = n(43990),
    o = n(32999),
    a = n(146587);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { project: l, application: n, guildId: i, channelId: s = null, onClose: u } = e,
                d = { guildId: i, channelId: s },
                c = (0, o.Ay)(l, n, d),
                p = (0, o.Sm)(l, n, d);
            return null == c
                ? null
                : (0, t.jsx)(r.$, {
                      variant: "primary",
                      size: "sm",
                      text: p ?? a.intl.string(a.t["Cia+A8"]),
                      onClick: (e) => {
                          (e.stopPropagation(), u?.(), c());
                      },
                  });
        },
    },
);
