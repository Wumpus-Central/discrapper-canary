var i = n(477900);
n(582128);
var r = n(855986),
    a = n(477782),
    s = n(414798),
    l = n(734057),
    o = n(576705),
    d = n(203982),
    c = n(652215),
    u = n(146587);
function _(e, t, n) {
    (d._.dispatchToLastSubscribed(c.jej.INSERT_TEXT, { plainText: e, rawText: t }), null != n && s.A.startTyping(n));
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { targetChannelId: t, label: n, mention: s } = e;
            return (0, r.bG)(
                [l.A, o.A],
                () => {
                    let e = null != t ? l.A.getChannel(t) : null;
                    return null != t && null != e && (e.isPrivate() || o.A.can(c.xBc.SEND_MESSAGES, e));
                },
                [t],
            ) && null != s
                ? (0, i.jsx)(a.Dr, {
                      id: "mention",
                      label: n ?? u.intl.string(u.t.P8tvKG),
                      action: () => _(s.display, s.raw, t),
                  })
                : null;
        },
        G: _,
    },
);
