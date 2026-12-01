i.r(t);
var n = i(477900);
i(582128);
var l = i(646514),
    s = i(996682),
    o = i(27989);
i.d(
    t,
    {},
    {
        ListBulletsIcon: function (e) {
            let {
                    size: t = "md",
                    width: i,
                    height: r,
                    color: a = l.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...u
                } = e,
                d = (0, o.J)(t),
                m = d?.width ?? i,
                g = d?.height ?? r;
            return (0, n.jsx)("svg", {
                ...(0, s.A)(u),
                xmlns: "http://www.w3.org/2000/svg",
                width: m,
                height: g,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, n.jsx)("path", {
                    fill: "string" == typeof a ? a : a.css,
                    d: "M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM4 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2 20a2 2 0 1 1 4 0 2 2 0 0 1-4 0ZM9 3a1 1 0 0 0 0 2h12a1 1 0 1 0 0-2H9ZM8 12a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1ZM9 19a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2H9Z",
                    className: c,
                }),
            });
        },
    },
);
