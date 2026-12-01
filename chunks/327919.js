var l = t(308528),
    n = t(378570),
    r = t(734057);
t.d(
    a,
    {},
    {
        A: async function (e, a, t) {
            if (e.length > 1) {
                let t,
                    l =
                        ((t = new Set(e)),
                        r.A.getSortedPrivateChannels().find(
                            (e) =>
                                e.isGroupDM() && e.recipients.length === t.size && e.recipients.every((e) => t.has(e)),
                        )?.id);
                if (null != l) {
                    (a(), (0, n.iN)(l, { navigationReplace: !0 }));
                    return;
                }
            }
            try {
                await l.A.openPrivateChannel({ recipientIds: e, onBeforeTransition: a });
            } catch {
                t();
            }
        },
    },
);
