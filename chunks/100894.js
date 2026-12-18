var i = n(582128),
    l = n(151271);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { expressionsListRef: t, store: n, getScrollOffsetForCategory: s } = e;
            return i.useCallback(
                (e) => {
                    let { searchQuery: i } = l.RQ.getState();
                    (n.setActiveCategoryIndex(e),
                        "" !== i ? (0, l.Ri)("") : t.current?.scrollToSectionTop(e, { offset: s?.(e) }));
                },
                [t, n, s],
            );
        },
    },
);
