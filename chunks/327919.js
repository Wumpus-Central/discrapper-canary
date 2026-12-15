var l = a(308528),
    n = a(378570),
    r = a(734057);
a.d(
    t,
    {},
    {
        A: async function (e, t, a) {
            if (e.length > 1) {
                let a,
                    l =
                        ((a = new Set(e)),
                        r.A.getSortedPrivateChannels().find(
                            (e) =>
                                e.isGroupDM() && e.recipients.length === a.size && e.recipients.every((e) => a.has(e)),
                        )?.id);
                if (null != l) {
                    (t(), (0, n.iN)(l, { navigationReplace: !0 }));
                    return;
                }
            }
            try {
                await l.A.openPrivateChannel({ recipientIds: e, onBeforeTransition: t });
            } catch {
                a();
            }
        },
    },
);
