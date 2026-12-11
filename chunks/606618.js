var i = n(477900),
    l = n(24825),
    s = n(834730),
    r = n(404778),
    a = n(652180),
    o = n(146587),
    d = n(427438);
function c(e) {
    let { children: t } = e;
    return (0, i.jsxs)("span", {
        className: d.HA,
        children: [
            (0, i.jsx)(l.TextControllerIcon, { size: "sm", color: "currentColor" }),
            (0, i.jsx)(s.E, { tag: "span", variant: "body-md/medium", color: "text-default", children: t }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { links: t } = e;
            return (0, i.jsx)("ul", {
                className: d.h8,
                children: t.map((e, t) => {
                    let { id: n, channelName: l, chatName: u } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: d.Jn,
                            children: [
                                t > 0 ? (0, i.jsx)(r.c, {}) : null,
                                (0, i.jsx)(s.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    className: d.yU,
                                    children:
                                        null != u
                                            ? o.intl.format(a.default["zw+ian"], {
                                                  channelName: l,
                                                  chatName: u,
                                                  channelHook: (e, t) => (0, i.jsx)(c, { children: e }, t),
                                                  chatHook: (e, t) =>
                                                      (0, i.jsx)(
                                                          s.E,
                                                          {
                                                              tag: "span",
                                                              variant: "body-md/medium",
                                                              color: "text-strong",
                                                              children: e,
                                                          },
                                                          t,
                                                      ),
                                              })
                                            : (0, i.jsx)(c, { children: l }),
                                }),
                            ],
                        },
                        n,
                    );
                }),
            });
        },
    },
);
