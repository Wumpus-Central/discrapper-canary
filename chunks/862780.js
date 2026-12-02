var l = n(882035),
    i = n(121894),
    r = n(52133);
n(661191);
let s = {},
    a = (0, l.h)((e) => ({
        pollsByChannelId: {},
        pollsByMessageId: {},
        updatePollState(t, n, l) {
            (0, i.r)(() => {
                e((e) => {
                    let i = l(e.pollsByChannelId[t]?.[n]);
                    return {
                        pollsByChannelId: { ...e.pollsByChannelId, [t]: { ...e.pollsByChannelId[t], [n]: i } },
                        pollsByMessageId: { ...e.pollsByMessageId, [n]: i },
                    };
                });
            });
        },
    }));
n.d(
    t,
    {},
    {
        A2: function (e, t, n) {
            a.getState().updatePollState(e, t, n);
        },
        d$: function (e) {
            return a((t) => t.pollsByChannelId[e] ?? s, r.A);
        },
        xt: function (e, t) {
            return a.getState().pollsByChannelId[e]?.[t];
        },
    },
);
