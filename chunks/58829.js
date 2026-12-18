async function n(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = new Worker(new URL("/assets/" + r.u(396612), r.b));
    try {
        return await new Promise((r, a) => {
            let i = setTimeout(() => a(Error("Preparing Cap sync data timed out.")), 6e4);
            function s() {
                (clearTimeout(i), a(Error("Could not start the Cap sync encoder. Local data is unchanged.")));
            }
            (n.addEventListener("error", s),
                n.addEventListener("messageerror", s),
                n.addEventListener("message", (e) => {
                    let { data: t } = e;
                    (clearTimeout(i),
                        null != t.payload && null != t.stats
                            ? r({ payload: t.payload, stats: t.stats })
                            : a(Error(t.error ?? "Could not prepare Cap sync data.")));
                }),
                n.postMessage({ document: e, gzip: t }));
        });
    } finally {
        n.terminate();
    }
}
(r(323874),
    r(14289),
    r(35956),
    r.d(
        t,
        {},
        {
            $: n,
            M: async function (e) {
                return (await n(e)).payload;
            },
        },
    ));
