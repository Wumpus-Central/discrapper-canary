n.d(t, { A: () => C });
var l = n(477900);
n(582128);
var r = n(503698),
    i = n.n(r),
    o = n(646514),
    a = n(565645),
    s = n(855986),
    u = n(121681),
    c = n(35275),
    d = n(655756);
function C(e) {
    let { guildId: t, emojiId: n, emojiName: r, className: C } = e,
        h = (0, s.bG)(
            [u.Ay],
            () => {
                if (null == n) return null;
                let e = u.Ay.getDisambiguatedEmojiContext(t);
                return e.getById(n) ?? e.getByName(n);
            },
            [t, n],
        );
    return null != h || null != r
        ? (0, l.jsx)(a.A, {
              emojiId: h?.id,
              emojiName: r ?? h?.name,
              animated: h?.animated ?? !1,
              className: i()(d.m, C),
          })
        : (0, l.jsx)(c.A, { className: i()(d.m, C), color: o.A.colors.CREATOR_REVENUE_LOCKED_CHANNEL_ICON.css });
}
