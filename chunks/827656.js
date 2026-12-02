var t = l(477900);
l(582128);
var i = l(939249),
    a = l(97808),
    r = l(778712),
    s = l(834730),
    d = l(100663),
    c = l(427262),
    o = l(652215),
    u = l(258576),
    x = l(792996),
    m = l(41799);
l.d(
    n,
    {},
    {
        A: function (e) {
            let { creator: n, guildId: l, onClose: p } = e;
            return (0, t.jsx)("div", {
                className: m.qr,
                children:
                    null != n
                        ? (0, t.jsxs)(i.D, {
                              className: m.xL,
                              onClick: function () {
                                  null != n &&
                                      (p(),
                                      (0, d.openUserProfileModal)({
                                          userId: n.id,
                                          guildId: l ?? void 0,
                                          appContext: o.BRT.APP,
                                      }));
                              },
                              children: [
                                  (0, t.jsx)(a.eu, {
                                      src: n.getAvatarURL(l, 48),
                                      size: r._3.SIZE_24,
                                      "aria-hidden": !0,
                                  }),
                                  (0, t.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: x.intl.format(u.default.ThorDA, {
                                          name: (0, t.jsx)(s.E, {
                                              tag: "span",
                                              className: m.Sq,
                                              variant: "body-sm/normal",
                                              color: "text-strong",
                                              children: (0, c.mG)(n),
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null,
            });
        },
    },
);
