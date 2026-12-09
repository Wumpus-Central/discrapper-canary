var l = n(807348);
n.d(
    t,
    {},
    {
        s: function (e) {
            let {
                    categoryIndex: t,
                    categories: n,
                    soundsGrid: i,
                    list: r,
                    hasNewSounds: s,
                    isNewSound: a,
                    getSectionHeaderHeight: o,
                } = e,
                { categoryInfo: u } = n[t] ?? {};
            if (u?.type !== l.Cx.GUILD || !s(u.guild.id)) return 0;
            let c = u.guild.id,
                d = i.findIndex((e) =>
                    e.some((e) => {
                        let { item: t, category: n } = e;
                        return n === l.Cx.GUILD && t.type === l.uq.SOUND && t.sound.guildId === c && a(t.sound);
                    }),
                );
            if (-1 === d || null == r) return 0;
            let h = i[d][0].gridSectionIndex,
                f = d - 3,
                m = i[f]?.[0]?.gridSectionIndex === h,
                p = r.getRowDescriptors(),
                g = p[d],
                x = m ? p[f] : null,
                S = r.getSectionDescriptors()[h];
            if (null == g || null == S) return 0;
            let E = 0 === h ? 0 : S.offset.top,
                y = g.offset.bottom - S.offset.top <= r.getListDimensions().height;
            return null == x || y ? 0 : (x.offset.top + x.offset.bottom) / 2 - o(h) - E;
        },
    },
);
