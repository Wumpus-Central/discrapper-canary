n.r(e);
var l = n(477900);
n(582128);
var i = n(646514),
    r = n(996682),
    o = n(27989);
n.d(
    e,
    {},
    {
        CirclePlusIcon: function (t) {
            let {
                    size: e = "md",
                    width: n,
                    height: a,
                    secondaryColor: s = "transparent",
                    secondaryColorClass: u = "",
                    color: d = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...f
                } = t,
                g = (0, o.J)(e),
                h = g?.width ?? n,
                p = g?.height ?? a;
            return (0, l.jsxs)("svg", {
                ...(0, r.A)(f),
                xmlns: "http://www.w3.org/2000/svg",
                width: h,
                height: p,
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
                        fill: "string" == typeof d ? d : d.css,
                        fillRule: "evenodd",
                        d: "M12 23a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm0-17a1 1 0 0 1 1 1v4h4a1 1 0 1 1 0 2h-4v4a1 1 0 1 1-2 0v-4H7a1 1 0 1 1 0-2h4V7a1 1 0 0 1 1-1Z",
                        clipRule: "evenodd",
                        className: c,
                    }),
                ],
            });
        },
    },
);
