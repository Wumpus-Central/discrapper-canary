var i = n(477900),
    l = n(855986),
    s = n(964486),
    r = n(793574),
    a = n(688810),
    o = n(495867),
    c = n(967198),
    u = n(129230),
    d = n(676279),
    h = n(453771),
    m = n(927578),
    g = n(694080),
    f = n(82498),
    p = n(831318),
    A = n(682901),
    x = n(652215),
    E = n(146587),
    _ = n(206433),
    j = n(323454);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { handleLearnMore: t, effectiveMaxSize: n, ...I } = e,
                C = (0, l.bG)([c.A], () => c.A.getGuildId()),
                { analyticsLocations: N } = (0, a.Ay)(r.A.FILE_UPLOAD_POPOUT, r.A.PREMIUM_UPSELL_MODAL);
            (0, s.Ay)(() => {
                (u.default.track(x.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: A.e.LARGER_FILE_UPLOAD_UPSELL,
                    location_section: x.JJy.FILE_UPLOAD_UPSELL_MODAL,
                    location_stack: N,
                    sku_id: (0, m.mH)(A.pe.TIER_2),
                    voice_guild_id: o.A.getGuildId() ?? null,
                }),
                    (0, g.sq)(x.U7l.PREMIUM_UPSELL_VIEWED, N, () => (0, f.uq)(A.e.LARGER_FILE_UPLOAD_UPSELL)));
            });
            let v = (0, h.Iu)({ guildId: C, maxSize: n }),
                y = (0, d.TM)() ? _.A : j.A;
            return (0, i.jsx)(a.f5, {
                value: N,
                children: (0, i.jsx)(p.A, {
                    title: E.intl.string(E.t["9C+41g"]),
                    subtitle: v,
                    graphic: { type: "video", src: y, loop: !0, loopAt: 2.1 },
                    secondaryCTA: E.intl.string(E.t.ZnqyZ2),
                    onSecondaryClick: t,
                    ...I,
                }),
            });
        },
    },
);
