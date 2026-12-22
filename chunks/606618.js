var i = n(477900),
    l = n(24825),
    s = n(834730),
    r = n(404778),
    a = n(146587),
    o = n(427438);
function d(e) {
    let { children: t } = e;
    return (0, i.jsxs)("span", {
        className: o.HA,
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
                className: o.h8,
                children: t.map((e, t) => {
                    let { id: n, channelName: l, chatName: c } = e;
                    return (0, i.jsxs)(
                        "li",
                        {
                            className: o.Jn,
                            children: [
                                t > 0 ? (0, i.jsx)(r.c, {}) : null,
                                (0, i.jsx)(s.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    className: o.yU,
                                    children:
                                        null != c
                                            ? a.intl.format(a.t.enMskr, {
                                                  channelName: l,
                                                  chatName: c,
                                                  channelHook: (e, t) => (0, i.jsx)(d, { children: e }, t),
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
                                            : (0, i.jsx)(d, { children: l }),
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
