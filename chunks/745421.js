var i = n(477900),
    l = n(582128),
    s = n(307301),
    r = n(850992),
    o = n(361670),
    a = n(256449),
    c = n(898578),
    u = n(832628),
    d = n(378058),
    m = n(148355),
    f = n(71393),
    g = n(400041),
    h = n(974504),
    E = n(377912),
    p = n(753670),
    I = n(146587),
    A = n(492479);
function y(e) {
    if ((0, d.Xw)(e) || !(0, d.FD)(e)) {
        let t = f.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: I.intl.format(I.t.cZOkbs, { source: t.name }),
                  graphic: (0, i.jsx)(g.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = c.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: I.intl.format(I.t.cZOkbs, { source: t.name }),
              graphic: (0, i.jsx)(m.A, { size: 32, sticker: (0, d.Id)(t), disableAnimation: !0 }),
          };
}
let x = l.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: l, className: c } = e,
        d = r.bM.useStore((e) => e.inspectedExpressionPosition),
        f = t[d.rowIndex]?.[d.columnIndex] ?? null,
        { item: g, isClosing: I } = (0, E.A)(f),
        x = (0, a.ln)(),
        S = g?.type === u.op.STICKER ? g.sticker : null,
        j = (0, p.A)(S);
    if (null == g) return null;
    if (g.type === u.op.CREATE_STICKER)
        return (0, i.jsx)(h.Ay, {
            className: c,
            isClosing: I,
            graphicPrimary: (0, i.jsx)("div", {
                className: A.P,
                children: (0, i.jsx)(s.PlusSmallIcon, { size: "md", color: "currentColor", className: A.K }),
            }),
            titlePrimary: g.name,
        });
    if (null == S) return null;
    let { graphic: C, title: _ } = y(S),
        N = (0, o.W$)(S, l, n) !== o.Ux.SENDABLE;
    return (0, i.jsx)(h.Ay, {
        className: c,
        isClosing: I,
        graphicPrimary: (0, i.jsx)(m.A, { isInteracting: !0, size: 40, sticker: S, disableAnimation: !0 }),
        graphicSecondary: C,
        titlePrimary: S.name,
        titleSecondary: _,
        isFavorite: x.includes(S.id),
        favoriteKey: S.id,
        isLocked: N,
        glowColors: j,
    });
});
n.d(t, {}, { A: x, s: y });
