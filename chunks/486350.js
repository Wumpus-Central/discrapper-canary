var i = n(73153),
    r = n(820672);
n.d(
    t,
    {},
    {
        p: function (e) {
            (i.h.dispatch({ type: "STREAM_REQUEST_COOLDOWN_START", userId: e }),
                setTimeout(() => {
                    i.h.dispatch({ type: "STREAM_REQUEST_COOLDOWN_END", userId: e });
                }, r.e));
        },
        q: function (e) {
            i.h.dispatch({ type: "STREAM_REQUEST_REMINDER_DISMISS", messageId: e });
        },
    },
);
