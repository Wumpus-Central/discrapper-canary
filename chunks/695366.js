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
        CircleErrorIcon: function (e) {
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
                        d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm1.44-15.94L13.06 14a1.06 1.06 0 0 1-2.12 0l-.38-6.94a1 1 0 0 1 1-1.06h.88a1 1 0 0 1 1 1.06Zm-.19 10.69a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z",
                        clipRule: "evenodd",
                        className: c,
                    }),
                ],
            });
        },
    },
);
