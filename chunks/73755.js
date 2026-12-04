c.r(s);
var l = c(477900);
c(582128);
var i = c(646514),
    t = c(996682),
    r = c(27989);
c.d(
    s,
    {},
    {
        SoundboardNewIcon: function (a) {
            let {
                    size: s = "md",
                    width: c,
                    height: e,
                    color: o = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: h = "",
                    secondaryColor: n = i.A.colors.ICON_BRAND,
                    secondaryColorClass: d = "",
                    ...p
                } = a,
                w = (0, r.J)(s),
                g = w?.width ?? c,
                u = w?.height ?? e;
            return (0, l.jsxs)("svg", {
                ...(0, t.A)(p),
                xmlns: "http://www.w3.org/2000/svg",
                width: g,
                height: u,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, l.jsx)("path", {
                        fill: "string" == typeof o ? o : o.css,
                        d: "M3.86 8.86c1.78-1.78 5.75-.7 8.86 2.41a13.5 13.5 0 0 1 1.62 1.94c.14.21.09.5-.1.66-.2.2-.4.4-.57.6a.59.59 0 0 1-.93-.04c-.38-.58-.86-1.17-1.43-1.74a9.62 9.62 0 0 0-4.05-2.53c-1.27-.35-1.83-.05-1.99.11-.16.16-.46.72-.11 2a9.61 9.61 0 0 0 2.53 4.04 9.61 9.61 0 0 0 4.22 2.57c.06.02.1.07.1.12 0 .52.05 1.03.16 1.51.06.3-.13.61-.44.65l-7.65 1a2 2 0 0 1-2.24-2.24L3 11c.04-.86.32-1.6.86-2.14ZM21.76 9.03a1 1 0 0 1 .48 1.94l-4 1a1 1 0 1 1-.48-1.94l4-1ZM19.3 3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4-1.4l4-4ZM7.68 2.05a1 1 0 0 1 1.27.63l1 3a1 1 0 0 1-1.9.64l-1-3a1 1 0 0 1 .63-1.27ZM13.03 1.76a1 1 0 0 1 1.94.48l-1 4a1 1 0 0 1-1.94-.48l1-4Z",
                        className: h,
                    }),
                    (0, l.jsx)("circle", {
                        cx: "19",
                        cy: "19",
                        r: "5",
                        fill: "string" == typeof n ? n : n.css,
                        className: d,
                    }),
                ],
            });
        },
    },
);
