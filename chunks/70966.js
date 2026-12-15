n.d(e, { A: () => u });
var r = n(477900);
n(582128);
var s = n(43990),
    i = n(95264),
    t = n(533835),
    a = n(258576),
    o = n(146587);
function u(l) {
    let e,
        { remixProject: n, guildId: u, linkRemix: d, isLoading: c = !1, onClose: p } = l,
        { copyProject: A, copyTicket: v } =
            ((e = (0, t.A)(n)),
            null != d
                ? { ownerProject: null, copyProject: d.project, copyTicket: d.ticket ?? void 0 }
                : { ownerProject: null, copyProject: e ? n : null, copyTicket: void 0 });
    return (0, r.jsx)(s.$, {
        variant: "primary",
        size: "sm",
        text: o.intl.string(a.default.XWgAfc),
        disabled: c || null == A,
        onClick: () => {
            null != A && (p(), (0, i.A)(A, u, v));
        },
    });
}
