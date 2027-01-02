var n = l(582128);
l.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.retryAt ?? null,
                [l, i] = n.useState(() => performance.now());
            return (
                n.useLayoutEffect(() => {
                    if (null == t) return;
                    let e = null;
                    return (
                        !(function l() {
                            let n = performance.now();
                            i(n);
                            let r = t - n;
                            if (r <= 0) return;
                            let a = r % 1e3;
                            e = setTimeout(l, 0 === a ? 1e3 : a);
                        })(),
                        () => {
                            null != e && clearTimeout(e);
                        }
                    );
                }, [t]),
                null != t ? l : void 0
            );
        },
    },
);
