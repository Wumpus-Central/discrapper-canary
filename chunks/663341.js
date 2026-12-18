s.r(h);
var t = s(477900);
s(582128);
var i = s(646514),
    r = s(996682),
    e = s(27989);
s.d(
    h,
    {},
    {
        PlusLargeIcon: function (a) {
            let {
                    size: h = "md",
                    width: s,
                    height: l,
                    color: n = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: o = "",
                    ...c
                } = a,
                d = (0, e.J)(h),
                w = d?.width ?? s,
                g = d?.height ?? l;
            return (0, t.jsx)("svg", {
                ...(0, r.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: w,
                height: g,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, t.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    d: "M13 3a1 1 0 1 0-2 0v8H3a1 1 0 1 0 0 2h8v8a1 1 0 0 0 2 0v-8h8a1 1 0 0 0 0-2h-8V3Z",
                    className: o,
                }),
            });
        },
    },
);
