s.r(h);
var e = s(477900);
s(582128);
var t = s(646514),
    i = s(996682),
    r = s(27989);
s.d(
    h,
    {},
    {
        ExperimentalScreenTransferIcon: function (a) {
            let {
                    size: h = "md",
                    width: s,
                    height: c,
                    color: n = t.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: l = "",
                    ...p
                } = a,
                d = (0, r.J)(h),
                o = d?.width ?? s,
                v = d?.height ?? c;
            return (0, e.jsx)("svg", {
                ...(0, i.A)(p),
                xmlns: "http://www.w3.org/2000/svg",
                width: o,
                height: v,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, e.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    d: "M22 15a1 1 0 1 1 0 2h-3.59l4.3 4.3a1 1 0 1 1-1.42 1.4L17 18.42V22a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1h6ZM12.5 17c.28 0 .5.22.5.5v4a.5.5 0 0 1-.5.5H9a1 1 0 1 1 0-2h1.5a.5.5 0 0 0 .5-.5v-2c0-.28.22-.5.5-.5h1ZM19 2a3 3 0 0 1 3 3v7.5a.5.5 0 0 1-.5.5H16a3 3 0 0 0-2.96 2.5c-.04.27-.26.5-.54.5H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h14Z",
                    className: l,
                }),
            });
        },
    },
);
