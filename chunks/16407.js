n.d(t, { D: () => L, openUploadError: () => b });
var i = n(477900);
n(582128);
var r = n(404938),
    a = n(192308),
    s = n(523527),
    l = n(855986),
    o = n(964486),
    d = n(793574),
    c = n(688810),
    u = n(495867),
    _ = n(967198),
    E = n(129230),
    A = n(676279),
    f = n(453771),
    h = n(927578),
    I = n(694080),
    p = n(82498),
    m = n(831318),
    g = n(682901),
    T = n(652215),
    S = n(146587),
    N = n(206433),
    C = n(323454);
let O = function (e) {
    let { handleLearnMore: t, effectiveMaxSize: n, ...r } = e,
        a = (0, l.bG)([_.A], () => _.A.getGuildId()),
        { analyticsLocations: s } = (0, c.Ay)(d.A.FILE_UPLOAD_POPOUT, d.A.PREMIUM_UPSELL_MODAL);
    (0, o.Ay)(() => {
        (E.default.track(T.HAw.PREMIUM_UPSELL_VIEWED, {
            type: g.e.LARGER_FILE_UPLOAD_UPSELL,
            location_section: T.JJy.FILE_UPLOAD_UPSELL_MODAL,
            location_stack: s,
            sku_id: (0, h.mH)(g.pe.TIER_2),
            voice_guild_id: u.A.getGuildId() ?? null,
        }),
            (0, I.sq)(T.U7l.PREMIUM_UPSELL_VIEWED, s, () => (0, p.uq)(g.e.LARGER_FILE_UPLOAD_UPSELL)));
    });
    let O = (0, f.Iu)({ guildId: a, maxSize: n }),
        R = (0, A.TM)() ? N.A : C.A;
    return (0, i.jsx)(c.f5, {
        value: s,
        children: (0, i.jsx)(m.A, {
            title: S.intl.string(S.t["9C+41g"]),
            subtitle: O,
            graphic: { type: "video", src: R, loop: !0, loopAt: 2.1 },
            secondaryCTA: S.intl.string(S.t.ZnqyZ2),
            onSecondaryClick: t,
            ...r,
        }),
    });
};
var R = n(976860);
function y(e) {
    let { title: t, help: n, showPremiumUpsell: a, effectiveMaxSize: l, transitionState: o, onClose: d } = e;
    return a
        ? (0, i.jsx)(O, {
              transitionState: o,
              onClose: d,
              handleLearnMore: function () {
                  ((0, s.A)(),
                      d(),
                      E.default.track(T.HAw.PREMIUM_PROMOTION_OPENED, {
                          location_section: T.JJy.FILE_UPLOAD_UPSELL_MODAL,
                          location_object: T.ZSU.NAVIGATION_LINK,
                      }),
                      (0, R.pX)(T.BVt.APPLICATION_STORE));
              },
              effectiveMaxSize: l,
          })
        : (0, i.jsx)(r.a, {
              title: t,
              subtitle: n,
              transitionState: o,
              actions: [{ text: S.intl.string(S.t["NX+WJN"]), onClick: d, variant: "primary" }],
              onClose: d,
          });
}
let L = "UPLOAD_ERROR_MODAL_KEY";
function b(e) {
    (0, a.qf)((t) => (0, i.jsx)(y, { ...t, ...e }), { modalKey: L });
}
