var n = t(308528),
    a = t(378570),
    r = t(734057);
t.d(
    i,
    {},
    {
        A: async function (e, i, t) {
            if (e.length > 1) {
                let t,
                    n =
                        ((t = new Set(e)),
                        r.A.getSortedPrivateChannels().find(
                            (e) =>
                                e.isGroupDM() && e.recipients.length === t.size && e.recipients.every((e) => t.has(e)),
                        )?.id);
                if (null != n) {
                    (i(), (0, a.iN)(n, { navigationReplace: !0 }));
                    return;
                }
            }
            try {
                await n.default.openPrivateChannel({ recipientIds: e, onBeforeTransition: i });
            } catch {
                t();
            }
        },
    },
);
