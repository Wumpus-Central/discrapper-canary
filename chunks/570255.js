h.r(s);
var t = h(477900);
h(582128);
var i = h(646514),
    e = h(996682),
    r = h(27989);
h.d(
    s,
    {},
    {
        ExperimentalLaptopTransferIcon: function (a) {
            let {
                    size: s = "md",
                    width: h,
                    height: c,
                    color: n = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: p = "",
                    ...l
                } = a,
                o = (0, r.J)(s),
                d = o?.width ?? h,
                v = o?.height ?? c;
            return (0, t.jsx)("svg", {
                ...(0, e.A)(l),
                xmlns: "http://www.w3.org/2000/svg",
                width: d,
                height: v,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, t.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    d: "M13 19.5a.5.5 0 0 1-.5.5H2a1 1 0 1 1 0-2h10.5c.28 0 .5.22.5.5v1ZM18 3a3 3 0 0 1 3 3v6.5a.5.5 0 0 1-.5.5H16a3 3 0 0 0-2.96 2.5c-.04.27-.26.5-.54.5h-9a.5.5 0 0 1-.5-.5V6a3 3 0 0 1 3-3h12ZM16 15a1 1 0 0 0-1 1v6a1 1 0 1 0 2 0v-3.59l4.3 4.3a1 1 0 1 0 1.4-1.42L18.42 17H22a1 1 0 1 0 0-2h-6Z",
                    className: p,
                }),
            });
        },
    },
);
