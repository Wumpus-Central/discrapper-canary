var a = i(477900);
i(582128);
var n = i(855986),
    s = i(477782),
    d = i(192308),
    l = i(308528),
    c = i(267102),
    r = i(474397),
    u = i(46653),
    p = i(652215),
    o = i(146587);
i.d(
    t,
    {},
    {
        A: function (e, t, i) {
            let h = (0, c.aL)();
            return (0, n.bG)([u.default], () => u.default.getId() === e) || t === p.BRT.POPOUT
                ? null
                : (0, a.jsx)(s.Dr, {
                      id: "message-user",
                      label: o.intl.string(o.t.OAJQlP),
                      action: () => {
                          ((0, r.A)(t, !0),
                              l.default.openPrivateChannel({ recipientIds: e }),
                              h.dispatch(p.jej.POPOUT_CLOSE),
                              (0, d.s7)());
                      },
                      icon: i,
                      leadingAccessory: null != i ? { type: "icon", icon: i } : void 0,
                  });
        },
    },
);
