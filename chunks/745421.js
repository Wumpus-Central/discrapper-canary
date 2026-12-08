var i = n(477900),
    l = n(582128),
    s = n(307301),
    r = n(850992),
    a = n(361670),
    o = n(898578),
    c = n(832628),
    u = n(378058),
    d = n(148355),
    m = n(71393),
    f = n(400041),
    h = n(974504),
    g = n(377912),
    E = n(753670),
    p = n(792996),
    I = n(492479);
function A(e) {
    if ((0, u.Xw)(e) || !(0, u.FD)(e)) {
        let t = m.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: p.intl.format(p.t.cZOkbs, { source: t.name }),
                  graphic: (0, i.jsx)(f.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = o.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: p.intl.format(p.t.cZOkbs, { source: t.name }),
              graphic: (0, i.jsx)(d.A, { size: 32, sticker: (0, u.Id)(t), disableAnimation: !0 }),
          };
}
let y = l.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: l, className: o } = e,
        u = r.bM.useStore((e) => e.inspectedExpressionPosition),
        m = null == u.source ? null : (t[u.rowIndex]?.[u.columnIndex] ?? null),
        { item: f, isClosing: p } = (0, g.A)(m),
        y = f?.type === c.op.STICKER ? f.sticker : null,
        x = (0, E.A)(y);
    if (null == f) return null;
    if (f.type === c.op.CREATE_STICKER)
        return (0, i.jsx)(h.A, {
            className: o,
            isClosing: p,
            graphicPrimary: (0, i.jsx)("div", {
                className: I.P,
                children: (0, i.jsx)(s.PlusSmallIcon, { size: "md", color: "currentColor", className: I.K }),
            }),
            titlePrimary: f.name,
        });
    if (null == y) return null;
    let { graphic: j, title: N } = A(y),
        C = (0, a.W$)(y, l, n) !== a.Ux.SENDABLE;
    return (0, i.jsx)(h.A, {
        className: o,
        isClosing: p,
        graphicPrimary: (0, i.jsx)(d.A, { isInteracting: !0, size: 40, sticker: y, disableAnimation: !0 }),
        graphicSecondary: j,
        titlePrimary: y.name,
        titleSecondary: N,
        isLocked: C,
        glowColors: x,
    });
});
n.d(t, {}, { A: y, s: A });
