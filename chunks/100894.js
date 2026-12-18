var l = n(582128),
    i = n(151271);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { expressionsListRef: t, store: n, getScrollOffsetForCategory: s } = e;
            return l.useCallback(
                (e) => {
                    let { searchQuery: l } = i.RQ.getState();
                    (n.setActiveCategoryIndex(e),
                        "" !== l ? (0, i.Ri)("") : t.current?.scrollToSectionTop(e, { offset: s?.(e) }));
                },
                [t, n, s],
            );
        },
    },
);
