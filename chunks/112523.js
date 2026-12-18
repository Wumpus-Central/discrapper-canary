t.r(s);
var l = t(477900);
t(582128);
var i = t(646514),
    d = t(996682),
    h = t(27989);
t.d(
    s,
    {},
    {
        StatusCompleteIcon: function (e) {
            let {
                    size: s = "md",
                    width: t,
                    height: a,
                    color: c = i.A.colors.ICON_FEEDBACK_INFO,
                    colorClass: n = "",
                    ...o
                } = e,
                p = (0, h.J)(s),
                r = p?.width ?? t,
                u = p?.height ?? a;
            return (0, l.jsx)("svg", {
                ...(0, d.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: r,
                height: u,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, l.jsx)("path", {
                    fill: "string" == typeof c ? c : c.css,
                    fillRule: "evenodd",
                    d: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm-2.52-6.7c.68.72 1.83.72 2.52 0l4.64-4.79a1.17 1.17 0 0 0-1.67-1.62l-4.22 4.36-1.71-1.8a1.17 1.17 0 0 0-1.7 1.6l2.14 2.25Z",
                    clipRule: "evenodd",
                    className: n,
                }),
            });
        },
    },
);
