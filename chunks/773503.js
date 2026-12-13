var l = n(477900),
    i = n(582128),
    r = n(435558),
    a = n.n(r),
    s = n(855986),
    o = n(97808),
    u = n(778712),
    c = n(834730),
    d = n(7807),
    m = n(646514),
    f = n(565645),
    p = n(287809),
    g = n(562153),
    h = n(401381);
function A(e) {
    let { avatarURL: t, avatarLabel: n, text: i, leading: r } = e;
    return (0, l.jsxs)("div", {
        className: h.AB,
        children: [
            (0, l.jsx)(o.eu, { "aria-label": n, size: u._3.SIZE_24, src: t }),
            (0, l.jsxs)(c.E, {
                className: h.PW,
                color: "text-overlay-light",
                variant: "body-sm/normal",
                children: [r, i],
            }),
        ],
    });
}
function C(e) {
    let { user: t, guildId: n, channelId: i } = e,
        r = (0, g.tx)(n, i, t);
    return null == t ? null : (0, l.jsx)(A, { avatarURL: t.getAvatarURL(n, 24, !1), avatarLabel: r, text: r });
}
function E(e) {
    let { soundboard: t, user: n, guildId: i } = e;
    if (null == n) return null;
    let r =
        null != t.emojiId || null != t.emojiName
            ? (0, l.jsx)(f.A, {
                  emojiId: t.emojiId ?? null,
                  emojiName: t.emojiName ?? null,
                  animated: t.emojiAnimated ?? !1,
                  alt: t.name,
                  size: "reaction",
              })
            : (0, l.jsx)(d.SoundboardIcon, { size: "refresh_sm", color: m.A.colors.ICON_DEFAULT });
    return (0, l.jsx)(A, { avatarURL: n.getAvatarURL(i, 24, !1), avatarLabel: n.username, text: t.name, leading: r });
}
let x = i.memo(function (e) {
    let { speakingUserIds: t, activeSoundboards: n, userIds: i, guildId: r, channelId: o } = e,
        u = (0, s.cf)([p.default], () => a().pick(p.default.getUsers(), i));
    return (0, l.jsxs)("div", {
        className: h.zr,
        children: [
            t.map((e) => {
                let t = u[e];
                return (0, l.jsx)(C, { user: t, guildId: r, channelId: o }, e);
            }),
            n.map((e) => {
                let t = null != e.userId ? u[e.userId] : void 0;
                return (0, l.jsx)(
                    E,
                    { soundboard: e, user: t, guildId: r, channelId: o },
                    `${e.soundboardId}:${e.userId}`,
                );
            }),
        ],
    });
});
n.d(t, {}, { A: x });
