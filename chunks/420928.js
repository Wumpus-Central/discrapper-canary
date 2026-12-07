n.d(
    t,
    {},
    {
        e: async function (e, t, n) {
            let i;
            return await fetch(e, {
                method: "POST",
                headers:
                    ((i = {
                        "content-type": t.type,
                        "x-conjure-capture-id": n.captureId,
                        "x-conjure-capture-meta": n.meta,
                    }),
                    null != n.build && (i["x-conjure-build"] = n.build),
                    null != n.uploadToken && (i["x-conjure-capture-token"] = n.uploadToken),
                    i),
                body: t,
            });
        },
    },
);
