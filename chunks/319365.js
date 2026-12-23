var l = n(477900),
    i = n(582128),
    s = n(727011),
    a = n(120570);
let r = i.createContext({
    conversationFocus: null,
    setConversationFocus: () => {},
    dismissReason: null,
    clearDismissReason: () => {},
    dismissFocus: () => {},
});
n.d(
    t,
    {},
    {
        D7: function () {
            return i.useContext(r);
        },
        h1: function (e) {
            let { channelId: t, children: n } = e,
                [o, c] = i.useState(null),
                [d, u] = i.useState(null),
                h = i.useCallback(() => u(null), []),
                m = i.useCallback(
                    (e) => {
                        null != o &&
                            (s.X.trackFocusModeDismissed({
                                channelId: t,
                                conversationId: o.conversationId,
                                dismissReason: e,
                            }),
                            u(e),
                            c(null));
                    },
                    [t, o],
                );
            i.useEffect(() => {
                function e() {
                    null == a.A.getSelectedConversationId(t) && m("navigation");
                }
                return (a.A.addChangeListener(e), () => a.A.removeChangeListener(e));
            }, [t, m]);
            let g = i.useMemo(
                () => ({
                    conversationFocus: o,
                    setConversationFocus: c,
                    dismissReason: d,
                    clearDismissReason: h,
                    dismissFocus: m,
                }),
                [o, d, h, m],
            );
            return (0, l.jsx)(r.Provider, { value: g, children: n });
        },
    },
);
