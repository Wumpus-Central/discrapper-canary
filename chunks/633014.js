(n.d(t, { y: () => l }), n(321073));
var i = n(361670),
    s = n(53799);
function l(e, t, n) {
    if ("" === e) return null;
    let l = [],
        r = [];
    return (
        s.Ay.queryStickers([e], !0)
            .map((e) => {
                let { sticker: t } = e;
                return t;
            })
            .forEach((e) => {
                let s = (0, i.W$)(e, t, n);
                s === i.Ux.SENDABLE ? l.push(e) : s === i.Ux.SENDABLE_WITH_PREMIUM && r.push(e);
            }),
        { sendable: l, sendableWithPremium: r }
    );
}
