a.d(t, { A: () => h });
var l = a(477900);
a(582128);
var n = a(503698),
    r = a.n(n),
    i = a(646514),
    s = a(565645),
    o = a(855986),
    u = a(121681),
    c = a(35275),
    d = a(655756);
function h(e) {
    let { guildId: t, emojiId: a, emojiName: n, className: h } = e,
        m = (0, o.bG)(
            [u.Ay],
            () => {
                if (null == a) return null;
                let e = u.Ay.getDisambiguatedEmojiContext(t);
                return e.getById(a) ?? e.getByName(a);
            },
            [t, a],
        );
    return null != m || null != n
        ? (0, l.jsx)(s.A, {
              emojiId: m?.id,
              emojiName: n ?? m?.name,
              animated: m?.animated ?? !1,
              className: r()(d.m, h),
          })
        : (0, l.jsx)(c.A, { className: r()(d.m, h), color: i.A.colors.CREATOR_REVENUE_LOCKED_CHANNEL_ICON.css });
}
