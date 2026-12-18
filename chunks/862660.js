t.r(s);
var i = t(477900);
t(582128);
var d = t(646514),
    h = t(996682),
    l = t(27989);
t.d(
    s,
    {},
    {
        StatusActiveIcon: function (e) {
            let {
                    size: s = "md",
                    width: t,
                    height: c,
                    color: n = d.A.colors.ICON_FEEDBACK_POSITIVE,
                    colorClass: a = "",
                    ...o
                } = e,
                r = (0, l.J)(s),
                p = r?.width ?? t,
                u = r?.height ?? c;
            return (0, i.jsx)("svg", {
                ...(0, h.A)(o),
                xmlns: "http://www.w3.org/2000/svg",
                width: p,
                height: u,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof n ? n : n.css,
                    fillRule: "evenodd",
                    d: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm0-4.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z",
                    clipRule: "evenodd",
                    className: a,
                }),
            });
        },
    },
);
