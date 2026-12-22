var i = n(477900),
    r = n(582128),
    a = n(404938),
    s = n(192308),
    l = n(465532),
    o = n(566908),
    d = n(388096),
    u = n(146587);
let c = "SCHEDULED_MESSAGE_CREATE_MODAL_KEY";
n.d(
    t,
    {},
    {
        default: function (e) {
            let { channel: t, transitionState: n, onClose: _, defaultValue: E, onSubmit: f, onClear: A } = e,
                [h, I] = r.useState(E),
                p = (0, o.Vf)(h);
            return (0, i.jsx)(a.a, {
                transitionState: n,
                size: "md",
                title: u.intl.string(u.t["3+ii4F"]),
                onClose: _,
                actions: [
                    {
                        variant: "secondary",
                        text: null != A ? u.intl.string(u.t.VkKicb) : u.intl.string(u.t["ETE/oC"]),
                        onClick:
                            null != A
                                ? function () {
                                      (A?.(), (0, s.Oo)(c));
                                  }
                                : _,
                    },
                    {
                        variant: "primary",
                        text: u.intl.string(u.t.iQ1SwX),
                        onClick: function () {
                            let e = h.toISOString();
                            (null != f ? f(e) : l.A.changeScheduledMessage(t.id, { scheduledTimestamp: e }),
                                (0, s.Oo)(c));
                        },
                        disabled: null != p,
                    },
                ],
                children: (0, i.jsx)(d.A, { defaultValue: E, onChange: I }),
            });
        },
        t: c,
    },
);
