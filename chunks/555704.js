e.r(s);
var i = e(477900);
e(582128);
var l = e(646514),
    h = e(996682),
    t = e(27989);
e.d(
    s,
    {},
    {
        AnalyticsIcon: function (a) {
            let {
                    size: s = "md",
                    width: e,
                    height: d,
                    color: n = l.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...o
                } = a,
                r = (0, t.J)(s),
                p = r?.width ?? e,
                w = r?.height ?? d;
            return (0, i.jsx)("svg", {
                ...(0, h.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    fillRule: "evenodd",
                    d: "M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm16-9.59V13a1 1 0 1 0 2 0V7a1 1 0 0 0-1-1h-6a1 1 0 1 0 0 2h3.59l-5.09 5.09-1.8-1.8a1 1 0 0 0-1.4 0l-4 4a1 1 0 1 0 1.4 1.42L9 13.4l1.8 1.8a1 1 0 0 0 1.4 0L18 9.4Z",
                    clipRule: "evenodd",
                    className: c,
                }),
            });
        },
    },
);
