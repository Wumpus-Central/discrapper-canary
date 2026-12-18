var a = c(477900);
c(582128);
var e = c(855986),
    p = c(165862),
    l = c(477782),
    o = c(366605),
    s = c(442433),
    d = c(396055),
    r = c(385703),
    t = c(485389);
c.d(
    i,
    {},
    {
        default: function (n) {
            let { onSelect: i } = n,
                c = (0, e.bG)([r.A], () => r.A.isPinned());
            return (0, t.L)()
                ? (0, a.jsx)(p.W, {
                      navId: "cap-guild-context",
                      "aria-label": "Cap",
                      onClose: s.Z_,
                      onSelect: i,
                      children: (0, a.jsx)(l.rX, {
                          children: (0, a.jsx)(l.Dr, {
                              id: "cap-pin",
                              label: c ? "Unpin Cap" : "Pin Cap",
                              icon: o.PinIcon,
                              leadingAccessory: { type: "icon", icon: o.PinIcon },
                              action: () => (0, d.zW)(!c),
                          }),
                      }),
                  })
                : null;
        },
    },
);
