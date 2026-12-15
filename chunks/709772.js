var l = n(477900);
n(582128);
var r = n(643909),
    s = n(558740),
    o = n(714126);
n.d(
    t,
    {},
    {
        a: (e) => {
            let { errorLabel: t, children: n, elementOptions: a } = e,
                i = Date.now();
            return (0, l.jsx)(
                o.W,
                {
                    label: t,
                    children: (0, l.jsx)(r.Elements, {
                        stripe: (0, s.Cv)(),
                        options: { mode: "setup", currency: "usd", setup_future_usage: "off_session", ...a },
                        children: n,
                    }),
                },
                i,
            );
        },
    },
);
