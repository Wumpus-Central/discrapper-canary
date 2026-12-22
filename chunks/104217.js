var i = n(73153);
n.d(
    e,
    {},
    {
        A: {
            disableFalsePositiveButton: function (t, e) {
                i.h.dispatch({ type: "MESSAGE_EXPLICIT_CONTENT_FP_SUBMIT", messageId: e, channelId: t });
            },
        },
    },
);
