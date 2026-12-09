var r = n(477900);
n(582128);
var l = n(643909),
    o = n(558740),
    a = n(714126);
n.d(
    t,
    {},
    {
        a: (e) => {
            let { errorLabel: t, children: n, elementOptions: i } = e,
                u = Date.now();
            return (0, r.jsx)(
                a.W,
                {
                    label: t,
                    children: (0, r.jsx)(l.Elements, {
                        stripe: (0, o.Cv)(),
                        options: { mode: "setup", currency: "usd", setup_future_usage: "off_session", ...i },
                        children: n,
                    }),
                },
                u,
            );
        },
    },
);
