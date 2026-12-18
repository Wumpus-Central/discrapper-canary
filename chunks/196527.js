i.r(t);
var e = i(477900);
i(582128);
var h = i(646514),
    a = i(996682),
    r = i(27989);
i.d(
    t,
    {},
    {
        StatusNotDeliveredIcon: function (s) {
            let {
                    size: t = "md",
                    width: i,
                    height: c,
                    color: d = h.A.colors.ICON_FEEDBACK_CRITICAL,
                    colorClass: n = "",
                    ...o
                } = s,
                l = (0, r.J)(t),
                p = l?.width ?? i,
                w = l?.height ?? c;
            return (0, e.jsx)("svg", {
                ...(0, a.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, e.jsx)("path", {
                    fill: "string" == typeof d ? d : d.css,
                    d: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm2.94-8.5a1.5 1.5 0 0 0 0-3H9.06a1.5 1.5 0 0 0 0 3h5.88Z",
                    className: n,
                }),
            });
        },
    },
);
