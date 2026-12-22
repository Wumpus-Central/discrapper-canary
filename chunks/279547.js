var i = n(582128),
    a = n(627784);
n.d(
    e,
    {},
    {
        d: function (t) {
            let { onError: e, onSuccess: n, report: l } = t,
                [s, r] = i.useState(!1);
            return {
                reportFalsePositive: i.useCallback(async () => {
                    if (!s) {
                        r(!0);
                        try {
                            (await l(), n?.());
                        } catch (n) {
                            let t = new a.LG(n);
                            e?.(t);
                        } finally {
                            r(!1);
                        }
                    }
                }, [s, e, n, l]),
                isReportFalsePositiveLoading: s,
            };
        },
    },
);
