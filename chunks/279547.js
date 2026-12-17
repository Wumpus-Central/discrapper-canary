var i = e(582128),
    l = e(627784);
e.d(
    n,
    {},
    {
        d: function (t) {
            let { onError: n, onSuccess: e, report: a } = t,
                [s, r] = i.useState(!1);
            return {
                reportFalsePositive: i.useCallback(async () => {
                    if (!s) {
                        r(!0);
                        try {
                            (await a(), e?.());
                        } catch (e) {
                            let t = new l.LG(e);
                            n?.(t);
                        } finally {
                            r(!1);
                        }
                    }
                }, [s, n, e, a]),
                isReportFalsePositiveLoading: s,
            };
        },
    },
);
