(n(582128),
    n.d(
        t,
        {},
        {
            s: function (e) {
                let {
                    listRef: t,
                    searchQuery: n,
                    nitroLockedSectionStates: l,
                    scrollTop: i,
                    sectionHeaderHeight: s = 0,
                    sectionFooterHeight: r = 0,
                } = e;
                if ("" !== n) return { isNitroLockedSectionVisible: !1, areOnlyNitroLockedSectionsVisible: !1 };
                let o = t?.current?.getSectionDescriptors(),
                    a = t.current?.getListDimensions()?.height;
                if (null == o || o.length !== l.length || null == a || a <= 0)
                    return { isNitroLockedSectionVisible: !1, areOnlyNitroLockedSectionsVisible: !1 };
                let c = i + a,
                    u = !1,
                    d = !1,
                    m = "function" == typeof s ? s : () => s,
                    f = "function" == typeof r ? r : () => r;
                return (
                    l.forEach((e, t) => {
                        let n = o[t],
                            l = n.offset.top + m(t);
                        Math.min(n.offset.bottom - f(t), c) - Math.max(l, i) >= 20 &&
                            (e.isNitroLocked ? (u = !0) : (d = !0));
                    }),
                    { isNitroLockedSectionVisible: u, areOnlyNitroLockedSectionsVisible: u && !d }
                );
            },
        },
    ));
