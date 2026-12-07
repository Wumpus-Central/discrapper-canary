var H = l(477900);
l(582128);
var V = l(534400),
    M = l(803484),
    Z = l(743981),
    t = l(557682);
l.d(
    v,
    {},
    {
        M: function (h) {
            let v = null === h.tag || 0 === h.tag.length ? "WUMP" : h.tag;
            return (0, H.jsx)("div", {
                className: t.fC,
                children: (0, H.jsx)(V.o9, {
                    guildId: h.guildId,
                    textClassName: t.em,
                    guildTag: v,
                    guildBadge:
                        "string" == typeof h.badge
                            ? h.badge
                            : (0, H.jsx)(M.J, {
                                  className: t.i6,
                                  badge: h.badge,
                                  width: Z.Sl.SIZE_12,
                                  height: Z.Sl.SIZE_12,
                                  primaryTintColor: h.primaryColor ?? void 0,
                                  secondaryTintColor: h.secondaryColor ?? void 0,
                              }),
                }),
            });
        },
    },
);
