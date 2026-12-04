var i = n(477900),
    s = n(582128),
    l = n(307301),
    r = n(850992),
    a = n(361670),
    o = n(898578),
    c = n(832628),
    u = n(378058),
    d = n(148355),
    m = n(71393),
    f = n(400041),
    g = n(974504),
    E = n(753670),
    h = n(792996),
    I = n(492479);
function p(e) {
    if ((0, u.Xw)(e) || !(0, u.FD)(e)) {
        let t = m.A.getGuild(e.guild_id);
        return null == t
            ? { title: null, graphic: null }
            : {
                  title: h.intl.format(h.t.cZOkbs, { source: t.name }),
                  graphic: (0, i.jsx)(f.A, { guild: t, size: 32, shouldAnimate: !1 }),
              };
    }
    let t = o.A.getStickerPack(e.pack_id);
    return null == t
        ? { title: null, graphic: null }
        : {
              title: h.intl.format(h.t.cZOkbs, { source: t.name }),
              graphic: (0, i.jsx)(d.A, { size: 32, sticker: (0, u.Id)(t), disableAnimation: !0 }),
          };
}
let A = s.memo(function (e) {
    let { stickersGrid: t, channel: n, currentUser: s, className: o } = e,
        u = r.bM.useStore((e) => e.inspectedExpressionPosition),
        m = t[u.rowIndex]?.[u.columnIndex],
        f = m?.type === c.op.STICKER ? m.sticker : null,
        h = (0, E.A)(null != u.source ? f : null);
    if (null == m || null == u.source) return null;
    if (m.type === c.op.CREATE_STICKER)
        return (0, i.jsx)(g.A, {
            className: o,
            graphicPrimary: (0, i.jsx)("div", {
                className: I.P,
                children: (0, i.jsx)(l.PlusSmallIcon, { size: "md", color: "currentColor", className: I.K }),
            }),
            titlePrimary: m.name,
        });
    if (null == f) return null;
    let { graphic: A, title: x } = p(f),
        y = (0, a.W$)(f, s, n) !== a.Ux.SENDABLE;
    return (0, i.jsx)(g.A, {
        className: o,
        graphicPrimary: (0, i.jsx)(d.A, { isInteracting: !0, size: 40, sticker: f, disableAnimation: !0 }),
        graphicSecondary: A,
        titlePrimary: f.name,
        titleSecondary: x,
        isLocked: y,
        glowColors: h,
    });
});
n.d(t, {}, { A: A, s: p });
