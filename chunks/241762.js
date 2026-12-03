var l = n(477900),
    s = n(582128);
let r = s.createContext(null);
n.d(
    t,
    {},
    {
        H: function () {
            let e = s.useContext(r);
            if (null == e)
                throw Error("useQuestBarExpansionContext requires a QuestBarExpansionContextProvider ancestor");
            return e;
        },
        R: function (e) {
            let {
                    children: t,
                    isExpanded: n,
                    isExpansionAnimationComplete: a,
                    collapsedHeight: i,
                    onCtxMenuClose: o,
                    onCtxMenuOpen: u,
                    onCtxMenuSelect: c,
                    onGameSheetOpen: d,
                    onGameSheetClose: p,
                } = e,
                m = s.useMemo(
                    () => ({
                        isExpanded: n,
                        isExpansionAnimationComplete: a,
                        collapsedHeight: i,
                        onCtxMenuClose: o,
                        onCtxMenuOpen: u,
                        onCtxMenuSelect: c,
                        onGameSheetOpen: d,
                        onGameSheetClose: p,
                    }),
                    [n, a, i, o, u, c, d, p],
                );
            return (0, l.jsx)(r.Provider, { value: m, children: t });
        },
    },
);
