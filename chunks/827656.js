var n = l(477900);
l(582128);
var i = l(939249),
    r = l(97808),
    a = l(778712),
    s = l(834730),
    c = l(100663),
    o = l(427262),
    d = l(652215),
    u = l(258576),
    p = l(792996),
    x = l(41799);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { creator: t, guildId: l, onClose: j } = e;
            return (0, n.jsx)("div", {
                className: x.qr,
                children:
                    null != t
                        ? (0, n.jsxs)(i.D, {
                              className: x.xL,
                              onClick: function () {
                                  null != t &&
                                      (j(),
                                      (0, c.openUserProfileModal)({
                                          userId: t.id,
                                          guildId: l ?? void 0,
                                          appContext: d.BRT.APP,
                                      }));
                              },
                              children: [
                                  (0, n.jsx)(r.eu, {
                                      src: t.getAvatarURL(l, 48),
                                      size: a._3.SIZE_24,
                                      "aria-hidden": !0,
                                  }),
                                  (0, n.jsx)(s.E, {
                                      variant: "body-sm/normal",
                                      color: "text-subtle",
                                      lineClamp: 1,
                                      children: p.intl.format(u.default.ThorDA, {
                                          name: (0, n.jsx)(s.E, {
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
