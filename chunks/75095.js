var n = e(477900),
    a = e(582128),
    r = e(821609),
    o = e(172799),
    d = e(792996);
e.d(
    i,
    {},
    {
        A: function (t) {
            let { sendState: i, onInvite: e, nameId: s } = t,
                c = a.useId();
            return (0, n.jsx)(r.$, {
                id: c,
                variant: "secondary",
                size: "sm",
                text: (function (t) {
                    switch (t) {
                        case o.iu.SENT:
                            return d.intl.string(d.t.dVT149);
                        case o.iu.ERROR:
                            return d.intl.string(d.t.wNcfpX);
                        default:
                            return d.intl.string(d.t.jYnGPG);
                    }
                })(i),
                "aria-labelledby": `${c} ${s}`,
                loading: i === o.iu.SENDING,
                disabled: i === o.iu.SENT,
                onClick: e,
            });
        },
    },
);
