var l = e(582128);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = t?.retryAt ?? null,
                [e, r] = l.useState(() => performance.now());
            return (
                l.useLayoutEffect(() => {
                    if (null == n) return;
                    let t = null;
                    return (
                        !(function e() {
                            let l = performance.now();
                            r(l);
                            let i = n - l;
                            if (i <= 0) return;
                            let a = i % 1e3;
                            t = setTimeout(e, 0 === a ? 1e3 : a);
                        })(),
                        () => {
                            null != t && clearTimeout(t);
                        }
                    );
                }, [n]),
                null != n ? e : void 0
            );
        },
    },
);
