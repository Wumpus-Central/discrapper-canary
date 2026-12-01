t.r(i);
var a = t(477900);
t(582128);
var c = t(646514),
    l = t(996682),
    n = t(27989);
t.d(
    i,
    {},
    {
        AnalyticsIcon: function (e) {
            let {
                    size: i = "md",
                    width: t,
                    height: s,
                    color: o = c.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: v = "",
                    ...d
                } = e,
                w = (0, n.J)(i),
                h = w?.width ?? t,
                r = w?.height ?? s;
            return (0, a.jsx)("svg", {
                ...(0, l.A)(d),
                xmlns: "http://www.w3.org/2000/svg",
                width: h,
                height: r,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, a.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    fillRule: "evenodd",
                    d: "M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm16-9.59V13a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1h-6a1 1 0 1 0 0 2h3.59l-5.09 5.09-1.8-1.8a1 1 0 0 0-1.4 0l-4 4a1 1 0 1 0 1.4 1.42L9 13.4l1.8 1.8a1 1 0 0 0 1.4 0L18 9.4Z",
                    clipRule: "evenodd",
                    className: v,
                }),
            });
        },
    },
);
