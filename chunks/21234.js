var l,
    i,
    r = n(793574),
    s = n(149468),
    a = n(129230),
    o = n(246042),
    u = n(368309),
    c = n(734091),
    d = n(652215),
    h = n(682901),
    f = (((l = {}).CAROUSEL = "carousel"), (l.COLLECTION = "collection"), (l.QUICK_ACCESS = "quick_access"), l),
    m =
        (((i = {}).CAROUSEL_GET_NITRO = "carousel_get_nitro"),
        (i.COLLECTION_LOCKED_SOUND = "collection_locked_sound"),
        (i.SEARCH_LOCKED_SOUND = "search_locked_sound"),
        (i.QUICK_ACCESS_LOCKED_SOUND = "quick_access_locked_sound"),
        i);
let p = {
    carousel: {
        upsellType: h.e.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL,
        section: d.JJy.SOUNDBOARD_NITRO_SOUNDS_CAROUSEL,
        object: d.ZSU.BUTTON_CTA,
    },
    collection: {
        upsellType: h.e.SOUNDBOARD_PREMIUM_DEFAULT_SOUND_CLICKED,
        section: d.JJy.SOUNDBOARD_NITRO_SOUNDS_COLLECTION,
        object: d.ZSU.SOUNDBOARD_SOUND,
    },
    quick_access: {
        upsellType: h.e.SOUNDBOARD_PREMIUM_DEFAULT_SOUND_CLICKED,
        section: d.JJy.SOUNDBOARD_NITRO_SOUNDS_QUICK_ACCESS,
        object: d.ZSU.SOUNDBOARD_SOUND,
    },
};
function g(e, t) {
    let { section: n, object: l } = p[e];
    return { ...t, section: n, object: l };
}
function x(e) {
    let { subtype: t, analyticsLocations: n, sound: l } = e;
    a.default.track(d.HAw.UPSELL_CLICKED, {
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
        ET: f,
        TH: m,
        WV: function (e) {
            let { upsellType: t } = p.carousel;
            (x({ subtype: "carousel_get_nitro", analyticsLocations: e }),
                (0, c.A)({ upsellType: t, location: g("carousel"), analyticsLocations: [...e, r.A.PREMIUM_UPSELL] }));
        },
        af: function (e) {
            let { source: t, subtype: n, sound: l, analyticsLocations: i, baseLocation: r, sectionType: a } = e,
                { upsellType: c, section: h } = p[t],
                f = g(t, r);
            (x({ subtype: n, analyticsLocations: i, sound: l }),
                s.Ay.trackWithMetadata(d.HAw.EXPRESSION_PICKER_LOCKED_EXPRESSION_SELECTED, {
                    type: c,
                    location: f,
                    expression_id: l.soundId,
                    expression_name: l.name,
                    expression_guild_id: l.guildId,
                    is_custom: !1,
                    expression_picker_section: (0, o.A)(a),
                    locked_reason: "PREMIUM_DEFAULT_SOUND_LOCKED",
                }),
                (0, u.p)(i, { upsellType: c, location: f, checkoutAnalyticsSection: h, soundId: l.soundId }));
        },
    },
);
