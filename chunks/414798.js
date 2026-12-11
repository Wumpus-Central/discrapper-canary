var i = n(73153);
n.d(
    t,
    {},
    {
        A: {
            startTyping(e) {
                i.h.dispatch({ type: "TYPING_START_LOCAL", channelId: e });
            },
            stopTyping(e) {
                i.h.dispatch({ type: "TYPING_STOP_LOCAL", channelId: e });
            },
        },
    },
);
