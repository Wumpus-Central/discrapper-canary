var a = n(477900),
    l = n(404938),
    r = n(146587),
    s = n(678180);
n.d(
    i,
    {},
    {
        default: function (t) {
            let { gameName: i, status: n, transitionState: e, onClose: o } = t;
            return (0, a.jsx)(l.a, {
                transitionState: e,
                onClose: o,
                title: r.intl.string(r.t.R0RpRX),
                subtitle:
                    "link_unavailable" === n
                        ? r.intl.formatToPlainString(s.default.yoPvEj, { gameName: i })
                        : r.intl.string(r.t.ZUEGFn),
                actions: [{ text: r.intl.string(r.t["NX+WJN"]), variant: "primary", onClick: o }],
            });
        },
    },
);
