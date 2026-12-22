var i = n(477900),
    r = n(582128),
    a = n(404938),
    s = n(150934),
    l = n(192308),
    o = n(817281),
    d = n(964404),
    u = n(146587);
function c(e) {
    let { onConfirm: t, onCancel: n, ...l } = e,
        [d, c] = r.useState(!1);
    return (
        r.useEffect(() => {
            o.Ay.updatedUnsyncedSettings({ disableEmbeddedActivityPopOutAlert: d });
        }, [d]),
        (0, i.jsx)(a.a, {
            ...l,
            size: "md",
            title: u.intl.string(u.t.ye21jI),
            subtitle: u.intl.string(u.t.hbagWD),
            actions: [
                {
                    text: u.intl.string(u.t.B8pz37),
                    onClick: function () {
                        (n?.(), l.onClose());
                    },
                    variant: "secondary",
                },
                {
                    text: u.intl.string(u.t.makWn9),
                    onClick: function () {
                        (t(), l.onClose());
                    },
                    variant: "primary",
                },
            ],
            actionBarInput: (0, i.jsx)(s.S, { checked: d, onChange: (e) => c(e), label: u.intl.string(u.t.wGAwOS) }),
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onConfirm: t, onCancel: n, usesPopoutContext: r = !1 } = e;
            d.Ay.disableEmbeddedActivityPopOutAlert
                ? t()
                : (0, l.qf)((e) => (0, i.jsx)(c, { ...e, onConfirm: t, onCancel: n }), {}, r ? "popout" : void 0);
        },
    },
);
