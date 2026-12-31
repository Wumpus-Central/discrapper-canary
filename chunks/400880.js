var t = l(477900);
l(582128);
var r = l(43990),
    o = l(32999),
    a = l(146587);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { project: n, application: l, guildId: i, channelId: s = null, onClose: u } = e,
                c = { guildId: i, channelId: s },
                d = (0, o.Ay)(n, l, c),
                p = (0, o.Sm)(n, l, c);
            return null == d
                ? null
                : (0, t.jsx)(r.$, {
                      variant: "primary",
                      size: "sm",
                      text: p ?? a.intl.string(a.t["Cia+A8"]),
                      onClick: (e) => {
                          (e.stopPropagation(), u?.(), d());
                      },
                  });
        },
    },
);
