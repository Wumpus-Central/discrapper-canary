(n.d(t, { y: () => s }), n(321073));
var i = n(361670),
    l = n(53799);
function s(e, t, n) {
    if ("" === e) return null;
    let s = [],
        r = [];
    return (
        l.Ay.queryStickers([e], !0)
            .map((e) => {
                let { sticker: t } = e;
                return t;
            })
            .forEach((e) => {
                let l = (0, i.W$)(e, t, n);
                l === i.Ux.SENDABLE ? s.push(e) : l === i.Ux.SENDABLE_WITH_PREMIUM && r.push(e);
            }),
        { sendable: s, sendableWithPremium: r }
    );
}
