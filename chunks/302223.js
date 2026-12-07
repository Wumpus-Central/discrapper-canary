var i = n(477900);
n(582128);
var l = n(503698),
    r = n.n(l),
    s = n(51183),
    a = n(208971),
    o = n(224437);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    activity: t,
                    className: n,
                    emojiClassName: l,
                    textClassName: u,
                    placeholderText: d,
                    soloEmojiClassName: c,
                    animate: h = !0,
                    hideTooltip: f = !1,
                    hideEmoji: g = !1,
                    children: A,
                } = e,
                p = (0, a.G)(t?.state);
            if (null == t) return null;
            let { emoji: I } = t,
                m = null != p && "" !== p ? p : d;
            return (0, i.jsxs)("div", {
                className: r()(o.__invalid_container, n),
                children: [
                    g || null == I
                        ? null
                        : (0, i.jsx)(s.A, {
                              emoji: I,
                              className: r()(o.Z, l, null != c ? { [c]: null == m || "" === m } : null),
                              animate: h,
                              hideTooltip: f,
                          }),
                    null != m && m.length > 0 ? (0, i.jsx)("span", { className: u, children: m }) : null,
                    A,
                ],
            });
        },
    },
);
