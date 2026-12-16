n.d(
    t,
    {},
    {
        e: async function (e, t, n, i) {
            let r;
            return await fetch(e, {
                method: "POST",
                headers:
                    ((r = {
                        "content-type": t.type,
                        "x-conjure-capture-id": n.captureId,
                        "x-conjure-capture-meta": n.meta,
                    }),
                    null != n.build && (r["x-conjure-build"] = n.build),
                    null != n.uploadToken && (r["x-conjure-capture-token"] = n.uploadToken),
                    r),
                body: t,
                ...(null == i ? {} : { signal: i }),
            });
        },
    },
);
