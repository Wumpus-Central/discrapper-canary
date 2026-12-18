var l,
    i,
    r = n(793574),
    s = n(149468),
    a = n(694080),
    o = n(82498),
    u = n(129230),
    c = n(246042),
    d = n(395251),
    h = n(652215),
    f = n(682901),
    m = (((l = {}).COLLECTION = "collection"), (l.QUICK_ACCESS = "quick_access"), l),
    p =
        (((i = {}).CAROUSEL_GET_NITRO = "carousel_get_nitro"),
        (i.COLLECTION_LOCKED_SOUND = "collection_locked_sound"),
        (i.SEARCH_LOCKED_SOUND = "search_locked_sound"),
        (i.QUICK_ACCESS_LOCKED_SOUND = "quick_access_locked_sound"),
        i);
let g = {
    collection: {
        upsellType: f.e.SOUNDBOARD_PREMIUM_DEFAULT_SOUND_CLICKED,
        section: h.JJy.SOUNDBOARD_NITRO_SOUNDS_COLLECTION,
        object: h.ZSU.SOUNDBOARD_SOUND,
    },
    quick_access: {
        upsellType: f.e.SOUNDBOARD_PREMIUM_DEFAULT_SOUND_CLICKED,
        section: h.JJy.SOUNDBOARD_NITRO_SOUNDS_QUICK_ACCESS,
        object: h.ZSU.SOUNDBOARD_SOUND,
    },
};
function x(e) {
    let { subtype: t, analyticsLocations: n, sound: l } = e;
    u.default.track(h.HAw.UPSELL_CLICKED, {
        type: "nitro_sounds",
        subtype: t,
        action: "primary",
        location_stack: n,
        sound_id: l?.soundId,
    });
}
n.d(
    t,
    {},
    {
        ET: m,
        TH: p,
        WV: function (e) {
            (x({ subtype: "carousel_get_nitro", analyticsLocations: e }),
                (0, a.sq)(h.U7l.PREMIUM_UPSELL_VIEWED, [...e, r.A.PREMIUM_UPSELL], () =>
                    (0, o.uq)(f.e.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL),
                ));
        },
        af: function (e) {
            let { source: t, subtype: n, sound: l, analyticsLocations: i, baseLocation: r, sectionType: a } = e,
                { upsellType: o, section: u } = g[t],
                f = (function (e, t) {
                    let { section: n, object: l } = g[e];
                    return { ...t, section: n, object: l };
                })(t, r);
            (x({ subtype: n, analyticsLocations: i, sound: l }),
                s.Ay.trackWithMetadata(h.HAw.EXPRESSION_PICKER_LOCKED_EXPRESSION_SELECTED, {
                    type: o,
                    location: f,
                    expression_id: l.soundId,
                    expression_name: l.name,
                    expression_guild_id: l.guildId,
                    is_custom: !1,
                    expression_picker_section: (0, c.A)(a),
                    locked_reason: "PREMIUM_DEFAULT_SOUND_LOCKED",
                }),
                (0, d.p)(i, { upsellType: o, location: f, checkoutAnalyticsSection: u, soundId: l.soundId }));
        },
    },
);
