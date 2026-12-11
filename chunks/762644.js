var i = n(582128),
    s = n(451988),
    l = n(661191),
    a = n(820672);
n.d(
    e,
    {},
    {
        A: function (t) {
            let e = null != t ? l.default.extractTimestamp(t) + a.M : null,
                n = i.useCallback(
                    (t) => {
                        if (null == e) return () => {};
                        let n = new s.Ep();
                        return (
                            !(function i() {
                                let s = e - Date.now();
                                s > 0 ? n.start(s, i) : t();
                            })(),
                            () => n.stop()
                        );
                    },
                    [e],
                );
            return i.useSyncExternalStore(n, () => null != e && e <= Date.now());
        },
    },
);
