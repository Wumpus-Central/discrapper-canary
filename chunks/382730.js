var r = n(7584),
    i = n(486020),
    l = n(673375);
n.d(
    t,
    {},
    {
        W: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 32;
            if (null == e) return null;
            if ("id" in e) return i.Ay.getEmojiURL({ id: e.id, animated: t && e.animated, size: n });
            if (null == r.Ay.convertSurrogateToBase(e.unicode)) return null;
            let a = l.A.getURL(e.unicode);
            return "" === a ? null : a;
        },
    },
);
