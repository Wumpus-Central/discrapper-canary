var l = n(73153);
n.d(
    t,
    {},
    {
        h: function (e, t, n, i) {
            l.h.dispatch({
                type: "BURST_REACTION_PICKER_ANIMATION_ADD",
                messageId: e,
                emojiName: t,
                emojiId: n,
                startPosition: i,
            });
        },
        p: function (e, t, n) {
            l.h.dispatch({ type: "BURST_REACTION_PICKER_ANIMATION_CLEAR", messageId: e, emojiName: t, emojiId: n });
        },
    },
);
