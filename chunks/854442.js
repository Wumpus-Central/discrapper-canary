var l = n(477900),
    s = n(582128),
    a = n(268218),
    i = n(472587),
    r = n(492428);
function o() {
    return (0, a.sq)({
        createPromise: () => Promise.all([n.e(252344), n.e(357462), n.e(472786), n.e(228402)]).then(n.bind(n, 449879)),
        webpackId: 449879,
        name: "CapCaptureMention",
    });
}
let c = s.lazy(async () => {
    let { CapCaptureCodeBlock: e } = await o();
    return { default: e };
});
n.d(
    t,
    {},
    {
        Dm: function (e, t) {
            let {
                key: n,
                channelId: a,
                messageId: o,
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return (0, r.R)() && (0, i.qQ)(e)
                ? (0, l.jsx)(
                      s.Suspense,
                      { fallback: t, children: (0, l.jsx)(c, { content: e, channelId: a, messageId: o, children: t }) },
                      n,
                  )
                : t;
        },
        yJ: async function () {
            try {
                await o();
            } catch {}
        },
        zw: c,
    },
);
