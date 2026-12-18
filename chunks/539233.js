var n = r(477900);
r(582128);
var a = r(855986),
    i = r(734057),
    o = r(487326),
    l = r(652215),
    s = r(563795);
function c(e) {
    return e?.isObfuscated() ? s.q : void 0;
}
r.d(
    t,
    {},
    {
        Ay: function (e) {
            let { channel: t, children: r } = e;
            return t?.isObfuscated()
                ? (0, n.jsx)("em", { className: s.q, children: r })
                : t?.type === l.rbe.PRIVATE_THREAD
                  ? (0, n.jsxs)(n.Fragment, { children: [(0, n.jsx)(o.A, { privateThread: !0 }), " ", r] })
                  : r;
        },
        Gw: function (e) {
            return (0, a.bG)([i.A], () => c(null == e ? void 0 : i.A.getChannel(e)), [e]);
        },
        tq: c,
    },
);
