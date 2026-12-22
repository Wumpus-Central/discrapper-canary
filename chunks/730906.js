var i = u(284009),
    l = u.n(i),
    t = u(855986),
    d = u(121681),
    o = u(7584);
u.d(
    n,
    {},
    {
        A: function (e) {
            let { emojiId: n, emojiName: u } = e,
                i = (0, t.bG)([d.Ay], () => (null != n ? d.Ay.getCustomEmojiById(n) : null));
            if (null != i || null != u)
                if (null == n)
                    return (
                        l()(null != u, "emojiName must be defined if emojiId is not defined"),
                        o.Ay.convertSurrogateToName(u, !1)
                    );
                else return i?.name;
        },
    },
);
