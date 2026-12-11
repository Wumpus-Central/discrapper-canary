var i = t(477900),
    l = t(582128),
    s = t(503698),
    r = t.n(s),
    a = t(815021),
    o = t(939249),
    c = t(534514),
    u = t(834730),
    d = t(320448),
    A = t(146587),
    h = t(906212);
t.d(
    n,
    {},
    {
        A: function (e) {
            let {
                    className: n,
                    iconContainerClassName: t,
                    icon: s,
                    title: m,
                    description: g,
                    userCount: C,
                    onClick: x,
                    highlight: f,
                    onDismiss: p,
                } = e,
                E = l.useCallback(
                    (e) => {
                        (e.stopPropagation(), p?.());
                    },
                    [p],
                );
            return (0, i.jsxs)(o.D, {
                className: r()(h.kL, n, null != f && { [h.U6]: f }),
                onClick: x,
                children: [
                    (0, i.jsx)("div", { className: r()(h.Kk, t), children: s }),
                    (0, i.jsxs)("div", {
                        className: h.FS,
                        children: [
                            (0, i.jsx)(c.D, { variant: "heading-sm/semibold", color: "text-strong", children: m }),
                            (0, i.jsx)(u.E, {
                                variant: "body-xs/normal",
                                color: "text-strong",
                                className: h.mG,
                                children: g,
                            }),
                            null != C && C > 0
                                ? (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          (0, i.jsx)(u.E, {
                                              variant: "body-xs/normal",
                                              color: "text-strong",
                                              className: h.Om,
                                              children: "\u2022",
                                          }),
                                          (0, i.jsx)(u.E, {
                                              variant: "body-xs/normal",
                                              color: "text-strong",
                                              className: h.mG,
                                              children: A.intl.format(A.t.NywdIj, { count: C }),
                                          }),
                                      ],
                                  })
                                : null,
                        ],
                    }),
                    null != p
                        ? (0, i.jsx)("div", { className: h.r, children: (0, i.jsx)(a.J, { size: "xs", onClick: E }) })
                        : (0, i.jsx)(d.ChevronSmallRightIcon, { size: "xs", color: "currentColor", className: h.OW }),
                ],
            });
        },
    },
);
