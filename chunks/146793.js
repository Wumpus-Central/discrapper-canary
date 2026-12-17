var i = t(582128),
    r = t(444927),
    a = t(662090);
t.d(
    s,
    {},
    {
        A: function (e) {
            let { searchOptions: s } = e,
                [t, n] = i.useState({ results: [], query: "", isSearching: !1 }),
                c = (0, r.A)(() => {
                    let e = new a.Ay((s, t) => {
                        n({ results: s, query: t, isSearching: e.isSearching });
                    });
                    return (e.setLimit(20), e.search(""), e);
                });
            return (
                i.useEffect(() => () => c.destroy(), [c]),
                i.useEffect(() => {
                    null != s && s !== c.options && c.setOptions(s);
                }, [c, s]),
                {
                    search: i.useCallback(
                        (e) => {
                            var s;
                            let { query: t, resultTypes: i } = e;
                            ((null != c.resultTypes &&
                                ((s = c.resultTypes), i.length === s.size && i.every((e) => s.has(e)))) ||
                                (c.setResultTypes(i), c.setLimit(1 === i.length ? 50 : 20)),
                                c.search("" === t.trim() ? "" : t),
                                n((e) => (e.isSearching === c.isSearching ? e : { ...e, isSearching: c.isSearching })));
                        },
                        [c],
                    ),
                    ...t,
                }
            );
        },
    },
);
