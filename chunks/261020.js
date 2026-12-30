var n = l(210528),
    i = l(723702),
    o = l(272984);
function r(C) {
    let e = null;
    ((0, i.xl)() || (e = window.open("", "_blank")), null != e ? (e.location.href = C) : window.open(C));
}
l.d(
    e,
    {},
    {
        C: r,
        n: function (C, e) {
            r(n.A.isProtocolRegistered() ? o.RQ.PLAYER_OPEN(C, e) : o.RQ.WEB_OPEN(C, e));
        },
    },
);
