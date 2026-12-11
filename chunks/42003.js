n.r(t);
var i = n(477900);
n(582128);
var r = n(646514),
    a = n(996682),
    s = n(27989);
n.d(
    t,
    {},
    {
        ExperimentalScreenTransferIcon: function (e) {
            let {
                    size: t = "md",
                    width: n,
                    height: l,
                    color: o = r.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: d = "",
                    ...c
                } = e,
                u = (0, s.J)(t),
                _ = u?.width ?? n,
                E = u?.height ?? l;
            return (0, i.jsx)("svg", {
                ...(0, a.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: _,
                height: E,
                fill: "none",
                viewBox: "0 0 24 24",
                children: (0, i.jsx)("path", {
                    fill: "string" == typeof o ? o : o.css,
                    d: "M22 15a1 1 0 1 1 0 2h-3.59l4.3 4.3a1 1 0 1 1-1.42 1.4L17 18.42V22a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1h6ZM12.5 17c.28 0 .5.22.5.5v4a.5.5 0 0 1-.5.5H9a1 1 0 1 1 0-2h1.5a.5.5 0 0 0 .5-.5v-2c0-.28.22-.5.5-.5h1ZM19 2a3 3 0 0 1 3 3v7.5a.5.5 0 0 1-.5.5H16a3 3 0 0 0-2.96 2.5c-.04.27-.26.5-.54.5H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h14Z",
                    className: d,
                }),
            });
        },
    },
);
