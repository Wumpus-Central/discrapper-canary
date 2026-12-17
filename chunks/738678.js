e.r(n);
var a = e(477900);
e(582128);
var i = e(646514),
    r = e(996682),
    l = e(27989);
e.d(
    n,
    {},
    {
        VrHeadsetIcon: function (t) {
            let {
                    size: n = "md",
                    width: e,
                    height: u,
                    color: o = i.A.colors.INTERACTIVE_ICON_DEFAULT,
                    colorClass: s = "",
                    ...c
                } = t,
                d = (0, l.J)(n),
                f = d?.width ?? e,
                m = d?.height ?? u;
            return (0, a.jsxs)("svg", {
                ...(0, r.A)(c),
                xmlns: "http://www.w3.org/2000/svg",
                width: f,
                height: m,
                fill: "none",
                viewBox: "0 0 24 24",
                children: [
                    (0, a.jsx)("path", {
                        fill: "string" == typeof o ? o : o.css,
                        d: "M8.46 8.64a1 1 0 0 1 1 1c0 .44-.3.8-.72.92l-.11.07c-.08.06-.2.19-.2.41a.99.99 0 0 1-.98.86h-.06a1 1 0 0 1-.94-1.05l.02-.32c.05-1.06.92-1.9 1.99-1.9Z",
                        className: s,
                    }),
                    (0, a.jsx)("path", {
                        fill: "string" == typeof o ? o : o.css,
                        fillRule: "evenodd",
                        d: "M15.55 5a5.5 5.5 0 0 1 5.15 3.67h.3a2 2 0 0 1 2 2v3.18a2 2 0 0 1-2 1.99h-.2A4.54 4.54 0 0 1 16.55 19a4.45 4.45 0 0 1-3.6-1.83 1.2 1.2 0 0 0-1.9 0 4.44 4.44 0 0 1-3.9 1.82 4.54 4.54 0 0 1-3.94-3.15H3a2 2 0 0 1-2-2v-3.18c0-1.1.9-1.99 2-1.99h.3A5.5 5.5 0 0 1 8.46 5h7.09Zm-7.1 2C6.6 7 5.06 8.5 4.97 10.41l-.02.66v3.18c0 1.43 1.05 2.66 2.34 2.74.85.06 1.63-.32 2.14-1.01a3.2 3.2 0 0 1 2.57-1.3c1 0 1.97.48 2.57 1.3.5.69 1.3 1.08 2.14 1.01 1.3-.08 2.34-1.31 2.34-2.74l-.02-3.84a3.54 3.54 0 0 0-3.49-3.43H8.45Z",
                        clipRule: "evenodd",
                        className: s,
                    }),
                ],
            });
        },
    },
);
