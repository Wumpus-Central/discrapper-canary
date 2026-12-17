var a = e(582128),
    i = e(451988),
    r = e(661191),
    l = e(820672);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = null != t ? r.default.extractTimestamp(t) + l.M : null,
                e = a.useCallback(
                    (t) => {
                        if (null == n) return () => {};
                        let e = new i.Ep();
                        return (
                            !(function a() {
                                let i = n - Date.now();
                                i > 0 ? e.start(i, a) : t();
                            })(),
                            () => e.stop()
                        );
                    },
                    [n],
                );
            return a.useSyncExternalStore(e, () => null != n && n <= Date.now());
        },
    },
);
