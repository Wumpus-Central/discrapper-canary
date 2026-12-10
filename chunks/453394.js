h.r(s);
var t = h(477900);
h(582128);
var e = h(646514),
    i = h(996682),
    r = h(27989);
h.d(
    s,
    {},
    {
        ExperimentalMobilePhoneTransferIcon: function (a) {
            let {
                    size: s = "md",
                    width: h,
                    height: l,
                    color: n = e.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: c = "",
                    ...o
                } = a,
                p = (0, r.J)(s),
                d = p?.width ?? h,
                v = p?.height ?? l;
            return (0, t.jsxs)("svg", {
                ...(0, i.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: d,
                height: v,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, t.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        d: "M16 1a3 3 0 0 1 3 3v8.5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5V4a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4.5c.28 0 .5.22.5.5v5a.5.5 0 0 1-.5.5H8a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3h8Z",
                        className: c,
                    }),
                    (0, t.jsx)("path", {
                        fill: "string" == typeof n ? n : n.css,
                        d: "M22 15a1 1 0 1 1 0 2h-3.59l4.3 4.3a1 1 0 1 1-1.42 1.4L17 18.42V22a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1h6Z",
                        className: c,
                    }),
                ],
            });
        },
    },
);
