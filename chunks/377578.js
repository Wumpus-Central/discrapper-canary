a.d(t, { A: () => d });
var l = a(477900);
a(582128);
var n = a(503698),
    r = a.n(n),
    i = a(646514),
    s = a(565645),
    o = a(855986),
    u = a(121681),
    c = a(35275),
    h = a(655756);
function d(e) {
    let { guildId: t, emojiId: a, emojiName: n, className: d } = e,
        p = (0, o.bG)(
            [u.Ay],
            () => {
                if (null == a) return null;
                let e = u.Ay.getDisambiguatedEmojiContext(t);
                return e.getById(a) ?? e.getByName(a);
            },
            [t, a],
        );
    return null != p || null != n
        ? (0, l.jsx)(s.A, {
              emojiId: p?.id,
              emojiName: n ?? p?.name,
              animated: p?.animated ?? !1,
              className: r()(h.m, d),
          })
        : (0, l.jsx)(c.A, { className: r()(h.m, d), color: i.A.colors.CREATOR_REVENUE_LOCKED_CHANNEL_ICON.css });
}
