h.r(t);
var i = h(477900);
h(582128);
var a = h(646514),
    e = h(996682),
    c = h(27989);
h.d(
    t,
    {},
    {
        StatusScheduledIcon: function (s) {
            let {
                    size: t = "md",
                    width: h,
                    height: d,
                    color: l = a.A.colors.ICON_STATUS_IDLE,
                    colorClass: r = "",
                    ...n
                } = s,
                o = (0, c.J)(t),
                p = o?.width ?? h,
                w = o?.height ?? d;
            return (0, i.jsx)("svg", {
                ...(0, e.A)(n),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: w,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof l ? l : l.css,
                    d: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm0-2.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm3.55-5.55a1 1 0 0 1-1.31.53l-2.03-.85A2 2 0 0 1 11 11.8V9.06a1 1 0 1 1 2 0v2.73l2.02.85c.51.21.75.8.54 1.31Z",
                    className: r,
                }),
            });
        },
    },
);
