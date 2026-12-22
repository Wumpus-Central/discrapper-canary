n.r(t);
var i = n(477900);
n(582128);
var r = n(646514),
    a = n(996682),
    s = n(27989);
n.d(
    t,
    {},
    {
        CircleXIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: l,
                    secondaryColor: o = "transparent",
                    secondaryColorClass: d = "",
                    color: u = r.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ..._
                } = e,
                E = (0, s.J)(t),
                f = E?.width ?? n,
                A = E?.height ?? l;
            return (0, i.jsxs)("svg", {
                ...(0, a.A)(_),
                xmlns: "http://www.w3.org/2000/svg",
                width: f,
                height: A,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, i.jsx)("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10",
                        fill: "string" == typeof o ? o : o.css,
                        className: d,
                    }),
                    (0, i.jsx)("path", {
                        fill: "string" == typeof u ? u : u.css,
                        fillRule: "evenodd",
                        d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm4.7-15.7a1 1 0 0 0-1.4 0L12 10.58l-3.3-3.3a1 1 0 0 0-1.4 1.42L10.58 12l-3.3 3.3a1 1 0 1 0 1.42 1.4L12 13.42l3.3 3.3a1 1 0 0 0 1.4-1.42L13.42 12l3.3-3.3a1 1 0 0 0 0-1.4Z",
                        clipRule: "evenodd",
                        className: c,
                    }),
                ],
            });
        },
    },
);
