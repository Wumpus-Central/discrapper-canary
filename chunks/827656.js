var l = n(477900);
n(582128);
var i = n(939249),
    r = n(97808),
    a = n(778712),
    s = n(834730),
    c = n(100663),
    o = n(427262),
    d = n(652215),
    u = n(258576),
    p = n(792996),
    x = n(41799);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { creator: t, guildId: n, onClose: j } = e;
            return (0, l.jsx)("div", {
                className: x.qr,
                children:
                    null != t
                        ? (0, l.jsxs)(i.D, {
                              className: x.xL,
                              onClick: function () {
                                  null != t &&
                                      (j(),
                                      (0, c.openUserProfileModal)({
                                          userId: t.id,
                                          guildId: n ?? void 0,
                                          appContext: d.BRT.APP,
                                      }));
                              },
                              children: [
                                  (0, l.jsx)(r.eu, {
                                      src: t.getAvatarURL(n, 48),
                                      size: a._3.SIZE_24,
                                      "aria-hidden": !0,
                                  }),
                                  (0, l.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: p.intl.format(u.default.ThorDA, {
                                          name: (0, l.jsx)(s.E, {
                                              tag: "span",
                                              className: x.Sq,
                                              variant: "body-sm/normal",
                                              color: "text-strong",
                                              children: (0, o.mG)(t),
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
