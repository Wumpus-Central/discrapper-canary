var i = r(477900);
r(582128);
var n = r(477782),
    l = r(308528),
    a = r(734057),
    s = r(146587);
r.d(
    e,
    {},
    {
        A: function (t, e) {
            let r = a.A.getChannel(t);
            return null == r || r.isMultiUserDM()
                ? null
                : (0, i.jsx)(n.Dr, {
                      id: "close-dm",
                      label: s.intl.string(s.t.jsvgc3),
                      action: () => l.default.closePrivateChannel(t, e),
                  });
        },
    },
);
