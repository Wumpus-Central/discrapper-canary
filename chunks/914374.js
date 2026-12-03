var i = n(477900);
n(582128);
var s = n(486020),
    l = n(415078);
function r(e) {
    return null != e.id ? s.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
}
(n(307731),
    n.d(
        t,
        {},
        {
            A: function (e) {
                let { emojis: t, totalCount: n } = e,
                    s = t.flatMap((e) => {
                        let t = r(e);
                        return null == t
                            ? []
                            : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
                    });
                return (0, i.jsx)(l.A, { items: s, totalCount: n, framed: !0 });
            },
            I: r,
        },
    ));
