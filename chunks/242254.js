var a = s(477900),
    i = s(582128),
    n = s(503698),
    l = s.n(n),
    r = s(782134),
    o = s(939249),
    u = s(692051),
    h = s(146587),
    d = s(317714);
s.d(
    t,
    {},
    {
        A: function (e) {
            let { onPlay: t, className: s, inactive: n } = e,
                c = i.useRef(null),
                m = (0, a.jsx)("div", {
                    className: d.P0,
                    ref: c,
                    children: (0, a.jsx)(r.PlayIcon, { size: "xs", color: "currentColor", className: d.Kk }),
                });
            return (0, a.jsx)(u.Y.Consumer, {
                children: (e) =>
                    n || null == t
                        ? (0, a.jsx)("div", { className: d.Iv, children: m })
                        : (0, a.jsx)(o.D, {
                              className: l()(s, d.Iv, { [d.vu]: !e.disableInteractions }),
                              onClick: t,
                              tabIndex: 0,
                              "aria-label": h.intl.string(h.t.RscU7I),
                              focusProps: { ringTarget: c },
                              children: m,
                          }),
            });
        },
    },
);
