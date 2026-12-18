var l = n(477900),
    i = n(582128),
    s = n(307301),
    r = n(850992),
    o = n(361670),
    a = n(898578),
    c = n(832628),
    u = n(378058),
    d = n(148355),
    m = n(71393),
    f = n(400041),
    g = n(974504),
    h = n(377912),
    E = n(753670),
    p = n(146587),
    I = n(492479);
function A(e) {
    if ((0, u.Xw)(e) || !(0, u.FD)(e)) {
        let t = m.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: p.intl.format(p.t.cZOkbs, { source: t.name }),
                  graphic: (0, l.jsx)(f.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = a.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: p.intl.format(p.t.cZOkbs, { source: t.name }),
              graphic: (0, l.jsx)(d.A, { size: 32, sticker: (0, u.Id)(t), disableAnimation: !0 }),
          };
}
let y = i.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: i, className: a } = e,
        u = r.bM.useStore((e) => e.inspectedExpressionPosition),
        m = t[u.rowIndex]?.[u.columnIndex] ?? null,
        { item: f, isClosing: p } = (0, h.A)(m),
        y = f?.type === c.op.STICKER ? f.sticker : null,
        x = (0, E.A)(y);
    if (null == f) return null;
    if (f.type === c.op.CREATE_STICKER)
        return (0, l.jsx)(g.Ay, {
            className: a,
            isClosing: p,
            graphicPrimary: (0, l.jsx)("div", {
                className: I.P,
                children: (0, l.jsx)(s.PlusSmallIcon, { size: "md", color: "currentColor", className: I.K }),
            }),
            titlePrimary: f.name,
        });
    if (null == y) return null;
    let { graphic: S, title: C } = A(y),
        _ = (0, o.W$)(y, i, n) !== o.Ux.SENDABLE;
    return (0, l.jsx)(g.Ay, {
        className: a,
        isClosing: p,
        graphicPrimary: (0, l.jsx)(d.A, { isInteracting: !0, size: 40, sticker: y, disableAnimation: !0 }),
        graphicSecondary: S,
        titlePrimary: y.name,
        titleSecondary: C,
        isLocked: _,
        glowColors: x,
    });
});
n.d(t, {}, { A: y, s: A });
