var r = n(477900);
n(582128);
var s = n(643909),
    l = n(558740),
    i = n(714126);
n.d(
    t,
    {},
    {
        a: (e) => {
            let { errorLabel: t, children: n, elementOptions: o } = e,
                u = Date.now();
            return (0, r.jsx)(
                i.W,
                {
                    label: t,
                    children: (0, r.jsx)(s.Elements, {
                        stripe: (0, l.Cv)(),
                        options: { mode: "setup", currency: "usd", setup_future_usage: "off_session", ...o },
                        children: n,
                    }),
                },
                u,
            );
        },
    },
);
