var n = a(308528),
    l = a(378570),
    r = a(734057);
a.d(
    t,
    {},
    {
        A: async function (e, t, a) {
            if (e.length > 1) {
                let a,
                    n =
                        ((a = new Set(e)),
                        r.A.getSortedPrivateChannels().find(
                            (e) =>
                                e.isGroupDM() && e.recipients.length === a.size && e.recipients.every((e) => a.has(e)),
                        )?.id);
                if (null != n) {
                    (t(), (0, l.iN)(n, { navigationReplace: !0 }));
                    return;
                }
            }
            try {
                await n.default.openPrivateChannel({ recipientIds: e, onBeforeTransition: t });
            } catch {
                a();
            }
        },
    },
);
