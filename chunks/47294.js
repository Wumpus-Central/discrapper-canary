var l = n(477900),
    r = n(582128),
    i = n(404938),
    a = n(150934),
    s = n(192308),
    u = n(817281),
    o = n(964404),
    c = n(146587);
function d(e) {
    let { onConfirm: t, onCancel: n, ...s } = e,
        [o, d] = r.useState(!1);
    return (
        r.useEffect(() => {
            u.Ay.updatedUnsyncedSettings({ disableEmbeddedActivityPopOutAlert: o });
        }, [o]),
        (0, l.jsx)(i.a, {
            ...s,
            size: "md",
            title: c.intl.string(c.t.ye21jI),
            subtitle: c.intl.string(c.t.hbagWD),
            actions: [
                {
                    text: c.intl.string(c.t.B8pz37),
                    onClick: function () {
                        (n?.(), s.onClose());
                    },
                    variant: "secondary",
                },
                {
                    text: c.intl.string(c.t.makWn9),
                    onClick: function () {
                        (t(), s.onClose());
                    },
                    variant: "primary",
                },
            ],
            actionBarInput: (0, l.jsx)(a.S, { checked: o, onChange: (e) => d(e), label: c.intl.string(c.t.wGAwOS) }),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onConfirm: t, onCancel: n, usesPopoutContext: r = !1 } = e;
            o.Ay.disableEmbeddedActivityPopOutAlert
                ? t()
                : (0, s.qf)((e) => (0, l.jsx)(d, { ...e, onConfirm: t, onCancel: n }), {}, r ? "popout" : void 0);
        },
    },
);
