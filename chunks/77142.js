var t = n(477900);
n(582128);
var i = n(789645),
    a = n(646514),
    r = n(58736),
    o = n(146587),
    s = n(541940);
n.d(
    l,
    {},
    {
        A: function (e) {
            let { title: l, icon: n, viewSwitcher: c, toolbarActions: d, onClose: u, children: h } = e,
                A = o.intl.string(o.t.cpT0Cq);
            return (0, t.jsxs)("div", {
                className: s.cO,
                children: [
                    (0, t.jsxs)(r.Ay, {
                        "aria-label": l,
                        toolbar: (0, t.jsxs)(t.Fragment, {
                            children: [
                                d,
                                (0, t.jsx)(r.Ay.Icon, { icon: i.XSmallIcon, tooltip: A, "aria-label": A, onClick: u }),
                            ],
                        }),
                        children: [
                            null != n
                                ? (0, t.jsx)(n, {
                                      size: "sm",
                                      color: a.A.colors.INTERACTIVE_ICON_DEFAULT,
                                      className: s.gB,
                                      "aria-hidden": !0,
                                  })
                                : null,
                            (0, t.jsx)(r.Ay.Title, { children: l }),
                            c,
                        ],
                    }),
                    (0, t.jsx)("div", { className: s.cb, "data-conjure-full-bleed-canvas": "", children: h }),
                ],
            });
        },
    },
);
