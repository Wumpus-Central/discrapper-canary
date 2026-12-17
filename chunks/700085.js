var s = n(477900),
    e = n(404938),
    r = n(834730),
    a = n(780964),
    o = n(766075),
    d = n(146587);
n.d(
    i,
    {},
    {
        default: function (t) {
            let { transitionState: i, onClose: n } = t;
            return (0, s.jsx)(e.a, {
                size: "sm",
                transitionState: i,
                onClose: n,
                title: d.intl.string(d.t.WfwodX),
                actions: [
                    {
                        variant: "primary",
                        onClick: () => {
                            (n(), (0, o.openUserSettings)(a.WebUserSettings.ACCOUNT_STANDING_PANEL));
                        },
                        text: d.intl.string(d.t.hvVgAZ),
                    },
                ],
                children: (0, s.jsx)(r.E, { variant: "body-md/normal", children: d.intl.string(d.t.I27WXW) }),
            });
        },
    },
);
