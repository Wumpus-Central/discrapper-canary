var t = l(465532),
    a = l(608299),
    i = l(274652),
    r = l(31717),
    s = l(859708),
    d = l(188538);
function u(e, n) {
    function l(l) {
        let a = n(l);
        return (a !== l && t.A.saveDraft(e, a, r.C.ChannelMessage), a);
    }
    (0, s.Vc)(e, l) || l(r.A.getDraft(e, r.C.ChannelMessage));
}
function o(e) {
    return `capture-${e}.png`;
}
l.d(
    n,
    {},
    {
        MZ: o,
        a5: function (e, n, l) {
            a.A.addFile({
                channelId: e,
                draftType: r.C.ChannelMessage,
                file: { platform: i.x.WEB, file: new File([n], o(l), { type: "image/png" }) },
            });
        },
        d6: u,
        r6: function (e, n, l) {
            let t = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
                a = "limit";
            return (
                u(e, (e) => {
                    if ((0, d.Cw)(e) >= 5) return ((a = "limit"), e);
                    for (let i of [n, l]) {
                        if (null == i) continue;
                        let n = (0, d.oT)(e, i);
                        if (n.length <= t) return ((a = "inserted"), n);
                    }
                    return ((a = "length"), e);
                }),
                a
            );
        },
    },
);
