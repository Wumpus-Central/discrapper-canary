let i = (0, n(196765).v)(() => ({ pinnedTypingUser: null }));
n.d(
    t,
    {},
    {
        QG: function (e) {
            return i((t) => (t.pinnedTypingUser?.channelId === e ? t.pinnedTypingUser : null));
        },
        jf: function (e) {
            i.getState().pinnedTypingUser?.ownerId === e && i.setState({ pinnedTypingUser: null });
        },
        qE: function (e) {
            i.setState({ pinnedTypingUser: e });
        },
    },
);
