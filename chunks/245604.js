n.r(t);
var l = n(477900);
n(582128);
var r = n(646514),
    i = n(996682),
    a = n(27989);
n.d(
    t,
    {},
    {
        CirclePlusIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: o,
                    secondaryColor: s = "transparent",
                    secondaryColorClass: u = "",
                    color: c = r.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...f
                } = e,
                h = (0, a.J)(t),
                A = h?.width ?? n,
                S = h?.height ?? o;
            return (0, l.jsxs)("svg", {
                ...(0, i.A)(f),
                xmlns: "http://www.w3.org/2000/svg",
                width: A,
                height: S,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, l.jsx)("circle", {
                        cx: "12",
                        cy: "12",
                        r: "10",
                        fill: "string" == typeof s ? s : s.css,
                        className: u,
                    }),
                    (0, l.jsx)("path", {
                        fill: "string" == typeof c ? c : c.css,
                        fillRule: "evenodd",
                        d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm0-17a1 1 0 0 1 1 1v4h4a1 1 0 1 1 0 2h-4v4a1 1 0 1 1-2 0v-4H7a1 1 0 1 1 0-2h4V7a1 1 0 0 1 1-1Z",
                        clipRule: "evenodd",
                        className: d,
                    }),
                ],
            });
        },
    },
);
