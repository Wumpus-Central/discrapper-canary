var l = n(149468),
    i = n(607180),
    s = n(129230),
    r = n(832628),
    o = n(652215),
    a = n(698279),
    c = n(682901);
n.d(
    t,
    {},
    {
        Dt: function (e) {
            let t,
                { sticker: n, location: i } = e;
            (n.type === r.NL.GUILD && (t = n.guild_id),
                l.Ay.trackWithMetadata(o.HAw.EXPRESSION_FAVORITED, {
                    location: i,
                    expression_type: a.kx.STICKER,
                    expression_id: n.id,
                    expression_name: n.name,
                    expression_guild_id: t,
                    is_animated: (0, r.Tw)(n.format_type),
                    is_custom: (0, r.zN)(n.type),
                }));
        },
        Fg: function () {
            s.default.track(o.HAw.SEARCH_STARTED, { ...(0, i.v9)(), search_type: o.I4_.STICKER });
        },
        HA: function (e, t, n) {
            l.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_VIEWED, {
                ...(0, i.v9)(),
                search_type: o.I4_.STICKER,
                total_results: t,
                query: e,
                is_suggestion: n,
            });
        },
        Qz: function (e) {
            null != e &&
                "" !== e &&
                l.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_EMPTY, {
                    ...(0, i.v9)(),
                    query: e,
                    search_type: o.I4_.STICKER,
                    source_object: "Sticker Picker",
                });
        },
        nQ: function (e, t, n) {
            let s;
            (0, i.Kh)();
            let { sticker: a } = e;
            (a.type === r.NL.GUILD && (s = a.guild_id),
                l.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_SELECTED, {
                    ...(0, i.nC)(),
                    load_id: a.id,
                    search_type: o.I4_.STICKER,
                    source_object: "Sticker Picker",
                    total_results: n,
                    expression_guild_id: s,
                    sticker_id: a.id,
                    query: t,
                }));
        },
        p4: function (e) {
            let {
                containerWidth: t,
                favoriteStickers: n,
                frequentlyUsedStickers: i,
                guildStickers: s,
                stickersTotal: c,
                extraProperties: u,
            } = e;
            l.Ay.trackWithMetadata(o.HAw.EXPRESSION_PICKER_OPENED, {
                width: t,
                tab: a.kx.STICKER,
                badged: !1,
                num_expressions_favorites: n.length,
                num_animated_expressions_favorites: n.filter((e) => (0, r.Tw)(e.format_type)).length,
                num_custom_expressions_favorites: n.filter((e) => (0, r.zN)(e.type)).length,
                num_standard_expressions_favorites: n.filter((e) => !(0, r.zN)(e.type)).length,
                num_expressions_frecent: i.length,
                num_custom_expressions_frecent: i.filter((e) => (0, r.zN)(e.type)).length,
                num_animated_expressions_frecent: i.filter((e) => (0, r.Tw)(e.format_type)).length,
                num_standard_expressions_frecent: i.filter((e) => !(0, r.zN)(e.type)).length,
                num_current_guild_expressions: s.length,
                num_custom_expressions_total: c,
                ...u,
            });
        },
        ry: function (e) {
            let t;
            (0, i.Kh)();
            let { sticker: n, category: s } = e;
            (n.type === r.NL.GUILD && (t = n.guild_id),
                l.Ay.trackWithMetadata(o.HAw.EXPRESSION_PICKER_EXPRESSION_SELECTED, {
                    type: c.e.EMOJI_PICKER_STICKER_CLICKED,
                    expression_id: n.id,
                    expression_name: n.name,
                    expression_picker_section: s,
                    expression_guild_id: t,
                    is_animated: (0, r.Tw)(n.format_type),
                    is_custom: (0, r.zN)(n.type),
                }));
        },
    },
);
