var i = n(621466),
    l = n(832628),
    s = n(129230),
    r = n(415078),
    o = n(652215),
    a = n(732139);
function c(e) {
    return "detail" in e && 0 === e.detail ? "keyboard" : "pointer";
}
n.d(
    t,
    {},
    {
        V$: function (e) {
            switch (e) {
                case l.Z2.FAVORITE:
                    return "favorites";
                case l.Z2.RECENT:
                    return "recent";
                case l.Z2.GUILD:
                case l.Z2.EMPTY_GUILD_UPSELL:
                    return "guild";
                case l.Z2.PACK:
                    return "pack";
                default:
                    return e.toLowerCase();
            }
        },
        m_: function (e) {
            switch (e) {
                case a.s.FAVORITES:
                    return "favorites";
                case a.s.RECENT:
                    return "recent";
                case a.s.TOP_GUILD_EMOJI:
                    return "top_guild";
                case a.s.GUILD:
                    return "guild";
                case a.s.PACK:
                    return "pack";
                case a.s.UNICODE:
                    return "standard";
                default:
                    return e.toLowerCase();
            }
        },
        sj: function (e) {
            let {
                location: t,
                tab: n,
                collapsed: i,
                section: l,
                sectionIndex: r,
                source: a,
                guildId: c = null,
                stickerPackId: u = null,
                numExpressions: d,
            } = e;
            s.default.track(o.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                location: t,
                tab: n,
                collapsed: i,
                guild_id: c,
                sticker_pack_id: u,
                num_expressions: d,
                section: l,
                section_index: r,
                source: a,
            });
        },
        t_: function (e, t) {
            let {
                location: n,
                tab: i,
                section: l,
                categoryIndex: r,
                numCategories: a,
                guildId: u = null,
                stickerPackId: d = null,
                numExpressions: m,
            } = t;
            s.default.track(o.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                location: n,
                tab: i,
                guild_id: u,
                sticker_pack_id: d,
                num_expressions: m,
                section: l,
                category_index: r,
                num_categories: a,
                num_visible_categories: (function (e) {
                    let t = e.closest('[role="list"]'),
                        n = t?.parentElement;
                    if (null == t || null == n) return null;
                    let { top: i, bottom: l } = n.getBoundingClientRect(),
                        s = 0;
                    for (let e of t.querySelectorAll('[role="listitem"]')) {
                        let t = e.getBoundingClientRect();
                        0 !== t.height && t.top >= i - 1 && t.bottom <= l + 1 && (s += 1);
                    }
                    return s;
                })(e.currentTarget),
                input_method: c(e),
            });
        },
        zs: function (e) {
            if ("keyboard" === c(e)) return "keyboard";
            let t = (0, i.vq)(e.target, Element) ? e.target : null;
            return t?.closest(`[${r.Q}]`) != null ? "preview" : "header";
        },
    },
);
