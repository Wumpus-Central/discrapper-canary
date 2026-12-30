var i = n(477900);
n(582128);
var l = n(503698),
    r = n.n(l),
    s = n(51183),
    a = n(208971),
    u = n(224437);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    activity: t,
                    className: n,
                    emojiClassName: l,
                    textClassName: o,
                    placeholderText: d,
                    soloEmojiClassName: c,
                    animate: h = !0,
                    hideTooltip: g = !1,
                    hideEmoji: f = !1,
                    children: A,
                } = e,
                I = (0, a.G)(t?.state);
            if (null == t) return null;
            let { emoji: E } = t,
                m = null != I && "" !== I ? I : d;
            return (0, i.jsxs)("div", {
                className: r()(u.__invalid_container, n),
                children: [
                    f || null == E
                        ? null
                        : (0, i.jsx)(s.A, {
                              emoji: E,
                              className: r()(u.Z, l, null != c ? { [c]: null == m || "" === m } : null),
                              animate: h,
                              hideTooltip: g,
                          }),
                    null != m && m.length > 0 ? (0, i.jsx)("span", { className: o, children: m }) : null,
                    A,
                ],
            });
        },
    },
);
