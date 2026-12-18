(n.d(t, { y: () => s }), n(321073));
var l = n(361670),
    i = n(53799);
function s(e, t, n) {
    if ("" === e) return null;
    let s = [],
        r = [];
    return (
        i.Ay.queryStickers([e], !0)
            .map((e) => {
                let { sticker: t } = e;
                return t;
            })
            .forEach((e) => {
                let i = (0, l.W$)(e, t, n);
                i === l.Ux.SENDABLE ? s.push(e) : i === l.Ux.SENDABLE_WITH_PREMIUM && r.push(e);
            }),
        { sendable: s, sendableWithPremium: r }
    );
}
