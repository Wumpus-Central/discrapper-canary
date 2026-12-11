var i = n(477900),
    r = n(866665),
    a = n(43990),
    s = n(729829),
    l = n(756977),
    o = n(902435),
    d = n(146587);
n.d(
    t,
    {},
    {
        B: function (e) {
            let { userId: t, channel: n, onAction: c, variant: u = "primary" } = e,
                _ = (0, s.u)(t, n),
                [E, A] = (0, l.A)(t, n.id);
            return null == _
                ? null
                : (0, i.jsx)(r.m, {
                      position: "top",
                      text: A,
                      shouldShow: E,
                      asContainer: !0,
                      children: (0, i.jsx)(a.$, {
                          text: d.intl.string(o.default.DKHhec),
                          variant: u,
                          size: "sm",
                          onClick: () => {
                              (_.handleRequestToStream({ analyticsLocation: "request to stream button" }), c?.());
                          },
                          fullWidth: !0,
                          disabled: E,
                      }),
                  });
        },
    },
);
