var a = i(477900),
    n = i(582128),
    r = i(43990),
    o = i(172799),
    s = i(146587);
i.d(
    e,
    {},
    {
        A: function (t) {
            let { sendState: e, onInvite: i, nameId: d } = t,
                c = n.useId();
            return (0, a.jsx)(r.$, {
                id: c,
                variant: "secondary",
                size: "sm",
                text: (function (t) {
                    switch (t) {
                        case o.iu.SENT:
                            return s.intl.string(s.t.dVT149);
                        case o.iu.ERROR:
                            return s.intl.string(s.t.wNcfpX);
                        default:
                            return s.intl.string(s.t.jYnGPG);
                    }
                })(e),
                "aria-labelledby": `${c} ${d}`,
                loading: e === o.iu.SENDING,
                disabled: e === o.iu.SENT,
                onClick: i,
            });
        },
    },
);
