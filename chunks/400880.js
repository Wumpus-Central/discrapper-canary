var r = n(477900);
n(582128);
var o = n(43990),
    l = n(616233),
    s = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { project: t, application: n, guildId: a, channelId: i = null, onClose: d } = e,
                u = (0, l.A)(t, n, { guildId: a, channelId: i });
            return null == u
                ? null
                : (0, r.jsx)(o.$, {
                      variant: "overlay-primary",
                      size: "sm",
                      text: s.intl.string(s.t["Cia+A8"]),
                      onClick: () => {
                          (d?.(), u());
                      },
                  });
        },
    },
);
