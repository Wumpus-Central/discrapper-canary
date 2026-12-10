var i = n(477900),
    l = n(582128),
    s = n(307301),
    r = n(850992),
    o = n(361670),
    a = n(898578),
    c = n(832628),
    u = n(378058),
    d = n(148355),
    m = n(71393),
    f = n(400041),
    h = n(974504),
    g = n(803246),
    E = n(377912),
    p = n(753670),
    I = n(792996),
    A = n(492479);
function y(e) {
    if ((0, u.Xw)(e) || !(0, u.FD)(e)) {
        let t = m.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: I.intl.format(I.t.cZOkbs, { source: t.name }),
                  graphic: (0, i.jsx)(f.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = a.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: I.intl.format(I.t.cZOkbs, { source: t.name }),
              graphic: (0, i.jsx)(d.A, { size: 32, sticker: (0, u.Id)(t), disableAnimation: !0 }),
          };
}
let x = l.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: l, className: a } = e,
        u = r.bM.useStore((e) => e.inspectedExpressionPosition),
        m = (0, g.I)(u) ? (t[u.rowIndex]?.[u.columnIndex] ?? null) : null,
        { item: f, isClosing: I } = (0, E.A)(m),
        x = f?.type === c.op.STICKER ? f.sticker : null,
        _ = (0, p.A)(x);
    if (null == f) return null;
    if (f.type === c.op.CREATE_STICKER)
        return (0, i.jsx)(h.A, {
            className: a,
            isClosing: I,
            graphicPrimary: (0, i.jsx)("div", {
                className: A.P,
                children: (0, i.jsx)(s.PlusSmallIcon, { size: "md", color: "currentColor", className: A.K }),
            }),
            titlePrimary: f.name,
        });
    if (null == x) return null;
    let { graphic: j, title: C } = y(x),
        N = (0, o.W$)(x, l, n) !== o.Ux.SENDABLE;
    return (0, i.jsx)(h.A, {
        className: a,
        isClosing: I,
        graphicPrimary: (0, i.jsx)(d.A, { isInteracting: !0, size: 40, sticker: x, disableAnimation: !0 }),
        graphicSecondary: j,
        titlePrimary: x.name,
        titleSecondary: C,
        isLocked: N,
        glowColors: _,
    });
});
n.d(t, {}, { A: x, s: y });
