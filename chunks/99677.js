h.r(t);
var a = h(477900);
h(582128);
var i = h(646514),
    l = h(996682),
    c = h(27989);
h.d(
    t,
    {},
    {
        ChatArrowRightIcon: function (s) {
            let {
                    size: t = "md",
                    width: h,
                    height: r,
                    color: e = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: n = "",
                    ...o
                } = s,
                p = (0, c.J)(t),
                d = p?.width ?? h,
                w = p?.height ?? r;
            return (0, a.jsxs)("svg", {
                ...(0, l.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: d,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, a.jsx)("path", {
                        d: "M12.2 22c.5-.01.66-.84.37-1.24A3 3 0 0 1 15 16h.46c.35 0 .6-.34.56-.69a3 3 0 0 1 5.1-2.43l.06.06c.29.28.77.12.8-.28L22 12a10 10 0 1 0-18.45 5.36c.13.19.11.44-.04.61l-2.06 2.37A1 1 0 0 0 2.2 22h10Z",
                        fill: "string" == typeof e ? e : e.css,
                        className: n,
                    }),
                    (0, a.jsx)("path", {
                        d: "M19.7 14.3a1 1 0 0 0-1.4 1.4l.29.3 2 2H15a1 1 0 1 0 0 2h5.59l-2.3 2.3a1 1 0 0 0 1.42 1.4l4-4a1 1 0 0 0 0-1.4l-2.57-2.58-1.43-1.43Z",
                        fill: "string" == typeof e ? e : e.css,
                        className: n,
                    }),
                ],
            });
        },
    },
);
