var t = n(477900);
n(582128);
var r = n(43990),
    o = n(616233),
    i = n(146587);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { project: l, application: n, guildId: a, channelId: s = null, onClose: u } = e,
                d = (0, o.A)(l, n, { guildId: a, channelId: s });
            return null == d
                ? null
                : (0, t.jsx)(r.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: i.intl.string(i.t["Cia+A8"]),
                      onClick: () => {
                          (u?.(), d());
                      },
                  });
        },
    },
);
