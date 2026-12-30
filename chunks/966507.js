var r = e(582128);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = t?.retryAt ?? null,
                [e, l] = r.useState(() => performance.now());
            return (
                r.useLayoutEffect(() => {
                    if (null == n) return;
                    let t = null;
                    return (
                        !(function e() {
                            let r = performance.now();
                            l(r);
                            let a = n - r;
                            if (a <= 0) return;
                            let i = a % 1e3;
                            t = setTimeout(e, 0 === i ? 1e3 : i);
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
