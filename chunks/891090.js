var i = n(149468),
    l = n(129230),
    s = n(832628),
    r = n(652215),
    a = n(698279),
    o = n(682901);
n.d(
    t,
    {},
    {
        Dt: function (e) {
            let t,
                { sticker: n, location: l } = e;
            (n.type === s.NL.GUILD && (t = n.guild_id),
                i.Ay.trackWithMetadata(r.HAw.EXPRESSION_FAVORITED, {
                    location: l,
                    expression_type: a.kx.STICKER,
                    expression_id: n.id,
                    expression_name: n.name,
                    expression_guild_id: t,
                    is_animated: (0, s.Tw)(n.format_type),
                    is_custom: (0, s.zN)(n.type),
                }));
        },
        Fg: function () {
            l.default.track(r.HAw.SEARCH_STARTED, { search_type: r.I4_.STICKER });
        },
        HA: function (e, t, n) {
            i.Ay.trackWithMetadata(r.HAw.SEARCH_RESULT_VIEWED, {
                search_type: r.I4_.STICKER,
                total_results: t,
                query: e,
                is_suggestion: n,
            });
        },
        Qz: function (e) {
            null != e &&
                "" !== e &&
                i.Ay.trackWithMetadata(r.HAw.SEARCH_RESULT_EMPTY, {
                    query: e,
                    search_type: r.I4_.STICKER,
                    source_object: "Sticker Picker",
                });
        },
        nQ: function (e, t, n) {
            let l,
                { sticker: a } = e;
            (a.type === s.NL.GUILD && (l = a.guild_id),
                i.Ay.trackWithMetadata(r.HAw.SEARCH_RESULT_SELECTED, {
                    load_id: a.id,
                    search_type: r.I4_.STICKER,
                    source_object: "Sticker Picker",
                    total_results: n,
                    expression_guild_id: l,
                    sticker_id: a.id,
                    query: t,
                }));
        },
        p4: function (e) {
            let {
                containerWidth: t,
                favoriteStickers: n,
                frequentlyUsedStickers: l,
                guildStickers: o,
                stickersTotal: c,
            } = e;
            i.Ay.trackWithMetadata(r.HAw.EXPRESSION_PICKER_OPENED, {
                width: t,
                tab: a.kx.STICKER,
                badged: !1,
                num_expressions_favorites: n.length,
                num_animated_expressions_favorites: n.filter((e) => (0, s.Tw)(e.format_type)).length,
                num_custom_expressions_favorites: n.filter((e) => (0, s.zN)(e.type)).length,
                num_standard_expressions_favorites: n.filter((e) => !(0, s.zN)(e.type)).length,
                num_expressions_frecent: l.length,
                num_custom_expressions_frecent: l.filter((e) => (0, s.zN)(e.type)).length,
                num_animated_expressions_frecent: l.filter((e) => (0, s.Tw)(e.format_type)).length,
                num_standard_expressions_frecent: l.filter((e) => !(0, s.zN)(e.type)).length,
                num_current_guild_expressions: o.length,
                num_custom_expressions_total: c,
            });
        },
        ry: function (e) {
            let t,
                { sticker: n, category: l } = e;
            (n.type === s.NL.GUILD && (t = n.guild_id),
                i.Ay.trackWithMetadata(r.HAw.EXPRESSION_PICKER_EXPRESSION_SELECTED, {
                    type: o.e.EMOJI_PICKER_STICKER_CLICKED,
                    expression_id: n.id,
                    expression_name: n.name,
                    expression_picker_section: l,
                    expression_guild_id: t,
                    is_animated: (0, s.Tw)(n.format_type),
                    is_custom: (0, s.zN)(n.type),
                }));
        },
    },
);
