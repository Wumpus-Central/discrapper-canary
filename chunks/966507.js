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
                            let i = n - r;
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
