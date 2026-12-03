n.r(t);
var i = n(477900);
n(582128);
var s = n(646514),
    l = n(996682),
    r = n(27989);
n.d(
    t,
    {},
    {
        FiltersHorizontalIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: a,
                    color: o = s.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...u
                } = e,
                d = (0, r.J)(t),
                m = d?.width ?? n,
                E = d?.height ?? a;
            return (0, i.jsx)("svg", {
                ...(0, l.A)(u),
                xmlns: "http://www.w3.org/2000/svg",
                width: m,
                height: E,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M22 5a1 1 0 0 1-1 1h-8.2a2.5 2.5 0 1 1 0-2H21a1 1 0 0 1 1 1ZM6 5c0 .34.04.67.11 1H3a1 1 0 0 1 0-2h3.11A4.5 4.5 0 0 0 6 5ZM22 19a1 1 0 0 1-1 1h-8.2a2.5 2.5 0 1 1 0-2H21a1 1 0 0 1 1 1ZM6 19c0 .34.04.67.11 1H3a1 1 0 1 1 0-2h3.11A4.5 4.5 0 0 0 6 19ZM21 13a1 1 0 1 0 0-2h-3.2a2.5 2.5 0 1 0 0 2H21ZM11.11 13a4.5 4.5 0 0 1 0-2H3a1 1 0 1 0 0 2h8.11Z",
                    className: c,
                }),
            });
        },
    },
);
