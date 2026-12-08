var i = n(477900);
n(582128);
var l = n(486020),
    s = n(415078);
function r(e) {
    return null != e.id ? l.Ay.getEmojiURL({ id: e.id, animated: !1, size: 48 }) : "" !== e.url ? e.url : void 0;
}
(n(307731),
    n.d(
        t,
        {},
        {
            A: function (e) {
                let { emojis: t, totalCount: n, className: l } = e,
                    a = t.flatMap((e) => {
                        let t = r(e);
                        return null == t
                            ? []
                            : [(0, i.jsx)("img", { src: t, alt: "" }, e.id ?? e.uniqueName ?? e.name)];
                    });
                return (0, i.jsx)(s.A, { items: a, totalCount: n, framed: !0, className: l });
            },
            I: r,
        },
    ));
