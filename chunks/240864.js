(n(582128),
    n.d(
        t,
        {},
        {
            s: function (e) {
                let {
                    listRef: t,
                    searchQuery: n,
                    nitroLockedSectionStates: i,
                    scrollTop: l,
                    sectionHeaderHeight: s = 0,
                    sectionFooterHeight: r = 0,
                } = e;
                if ("" !== n) return { isNitroLockedSectionVisible: !1, areOnlyNitroLockedSectionsVisible: !1 };
                let o = t?.current?.getSectionDescriptors(),
                    a = t.current?.getListDimensions()?.height;
                if (null == o || o.length !== i.length || null == a || a <= 0)
                    return { isNitroLockedSectionVisible: !1, areOnlyNitroLockedSectionsVisible: !1 };
                let c = l + a,
                    u = !1,
                    d = !1,
                    m = "function" == typeof s ? s : () => s,
                    f = "function" == typeof r ? r : () => r;
                return (
                    i.forEach((e, t) => {
                        let n = o[t],
                            i = n.offset.top + m(t);
                        Math.min(n.offset.bottom - f(t), c) - Math.max(i, l) >= 20 &&
                            (e.isNitroLocked ? (u = !0) : (d = !0));
                    }),
                    { isNitroLockedSectionVisible: u, areOnlyNitroLockedSectionsVisible: u && !d }
                );
            },
        },
    ));
