var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(559106),
    l = n(834730),
    o = n(778956);
n.d(
    t,
    {},
    {
        Q: function (e) {
            let {
                focusProps: t,
                lineClamp: n = 1,
                role: r = "button",
                text: d,
                textVariant: c = "body-md/medium",
                type: u = "button",
                variant: _ = "primary",
                buttonRef: E,
                className: A,
                style: f,
                ...h
            } = e;
            return (0, i.jsx)(s.vN, {
                ...t,
                children: (0, i.jsx)("button", {
                    className: a()(o.textButton, o[_]),
                    "data-mana-component": "text-button",
                    role: r,
                    type: u,
                    ref: E,
                    ...h,
                    children: (0, i.jsx)(l.E, {
                        tag: "span",
                        variant: c,
                        color: "none",
                        lineClamp: n,
                        className: o.text,
                        children: d,
                    }),
                }),
            });
        },
    },
);
