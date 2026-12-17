n.r(t);
var i = n(477900);
n(582128);
var s = n(646514),
    o = n(996682),
    l = n(27989);
n.d(
    t,
    {},
    {
        CompassIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: r,
                    color: a = s.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: u = "",
                    ...c
                } = e,
                d = (0, l.J)(t),
                E = d?.width ?? n,
                _ = d?.height ?? r;
            return (0, i.jsxs)("svg", {
                ...(0, o.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: E,
                height: _,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, i.jsx)("path", {
                        fill: "string" == typeof a ? a : a.css,
                        d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
                        className: u,
                    }),
                    (0, i.jsx)("path", {
                        fill: "string" == typeof a ? a : a.css,
                        fillRule: "evenodd",
                        d: "M23 12a11 11 0 1 1-22 0 11 11 0 0 1 22 0ZM7.74 9.3A2 2 0 0 1 9.3 7.75l7.22-1.45a1 1 0 0 1 1.18 1.18l-1.45 7.22a2 2 0 0 1-1.57 1.57l-7.22 1.45a1 1 0 0 1-1.18-1.18L7.74 9.3Z",
                        clipRule: "evenodd",
                        className: u,
                    }),
                ],
            });
        },
    },
);
