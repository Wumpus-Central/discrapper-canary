c.r(s);
var e = c(477900);
c(582128);
var l = c(646514),
    t = c(996682),
    i = c(27989);
c.d(
    s,
    {},
    {
        ImagesIcon: function (a) {
            let {
                    size: s = "md",
                    width: c,
                    height: h,
                    color: n = l.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: r = "",
                    ...d
                } = a,
                o = (0, i.J)(s),
                v = o?.width ?? c,
                p = o?.height ?? h;
            return (0, e.jsxs)("svg", {
                ...(0, t.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: v,
                height: p,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, e.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        d: "M4 8v7.5a.5.5 0 0 1-.5.5H3a1 1 0 0 1-1-1V8a6 6 0 0 1 6-6h7a1 1 0 0 1 1 1v.5a.5.5 0 0 1-.5.5H8a4 4 0 0 0-4 4Z",
                        className: r,
                    }),
                    (0, e.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        fillRule: "evenodd",
                        d: "M6 9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V9Zm13.8 9.79L16.82 15a2 2 0 0 0-3.14 0l-2.09 2.65-.13-.16a1.5 1.5 0 0 0-2.36.05l-.95 1.26a.75.75 0 0 0 .6 1.2h10.46c.62 0 .97-.72.59-1.21ZM11.73 8.3c.57-.56 1.52-.01 1.33.77a.8.8 0 0 0 .55.96c.77.22.77 1.3 0 1.53a.8.8 0 0 0-.55.96c.19.77-.76 1.32-1.33.76a.8.8 0 0 0-1.1 0c-.58.56-1.53.01-1.33-.76a.8.8 0 0 0-.56-.96c-.77-.22-.77-1.31 0-1.53a.8.8 0 0 0 .56-.96c-.2-.78.75-1.33 1.32-.77.31.3.8.3 1.11 0Z",
                        clipRule: "evenodd",
                        className: r,
                    }),
                ],
            });
        },
    },
);
