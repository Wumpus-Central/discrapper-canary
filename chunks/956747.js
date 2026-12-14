var i = t(477900);
t(582128);
var l = t(855986),
    s = t(477782),
    r = t(249288),
    a = t(221598),
    o = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, l.bG)([r.A], () => r.A.getToastsEnabled(e));
            return (0, i.jsx)(s.sL, {
                id: "show-call-chat-toasts",
                label: o.intl.string(o.t["5NL5vT"]),
                checked: n,
                action: () => a.A.setCallChatToastsEnabled(e, !n),
            });
        },
    },
);
