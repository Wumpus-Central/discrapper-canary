var l = n(582128),
    i = n(688810),
    r = n(74847),
    a = n(240620);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { analyticsLocations: t } = (0, i.Ay)();
            return {
                onShareClick: l.useCallback(
                    async (n) => {
                        let {
                            clips: l,
                            onShareComplete: i,
                            messageReference: s,
                            povTargetInformation: o,
                            onShared: u,
                            keepModalsOpen: c,
                        } = n;
                        if (0 === l.length) return;
                        let d = (0, r.t)(e);
                        try {
                            await (0, a.K)(l, {
                                channelId: d ? e : void 0,
                                analyticsLocations: t,
                                messageReference: s,
                                povTargetInformation: o,
                                onShared: u,
                                keepModalsOpen: c,
                            });
                        } catch (e) {
                        } finally {
                            i?.();
                        }
                    },
                    [e, t],
                ),
            };
        },
    },
);
