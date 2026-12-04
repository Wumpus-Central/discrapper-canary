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
    I = n(792996),
    p = n(492479);
function A(e) {
    if ((0, u.Xw)(e) || !(0, u.FD)(e)) {
        let t = m.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: I.intl.format(I.t.cZOkbs, { source: t.name }),
                  graphic: (0, i.jsx)(f.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = o.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: I.intl.format(I.t.cZOkbs, { source: t.name }),
              graphic: (0, i.jsx)(d.A, { size: 32, sticker: (0, u.Id)(t), disableAnimation: !0 }),
          };
}
let x = l.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: l, className: o } = e,
        u = r.bM.useStore((e) => e.inspectedExpressionPosition),
        m = null == u.source ? null : (t[u.rowIndex]?.[u.columnIndex] ?? null),
        { item: f, isClosing: I } = (0, g.A)(m),
        x = f?.type === c.op.STICKER ? f.sticker : null,
        y = (0, E.A)(x);
    if (null == f) return null;
    if (f.type === c.op.CREATE_STICKER)
        return (0, i.jsx)(h.A, {
            className: o,
            isClosing: I,
            graphicPrimary: (0, i.jsx)("div", {
                className: p.P,
                children: (0, i.jsx)(s.PlusSmallIcon, { size: "md", color: "currentColor", className: p.K }),
            }),
            titlePrimary: f.name,
        });
    if (null == x) return null;
    let { graphic: j, title: _ } = A(x),
        N = (0, a.W$)(x, l, n) !== a.Ux.SENDABLE;
    return (0, i.jsx)(h.A, {
        className: o,
        isClosing: I,
        graphicPrimary: (0, i.jsx)(d.A, { isInteracting: !0, size: 40, sticker: x, disableAnimation: !0 }),
        graphicSecondary: j,
        titlePrimary: x.name,
        titleSecondary: _,
        isLocked: N,
        glowColors: y,
    });
});
n.d(t, {}, { A: x, s: A });
