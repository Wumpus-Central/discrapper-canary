async function n(e) {
    return { answered: !0, value: await e };
}
l.d(
    t,
    {},
    {
        W: async function (e) {
            let t,
                l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15e3;
            if (null == l) return n(e);
            let r = new Promise((e) => {
                t = setTimeout(() => e({ answered: !1 }), l);
            });
            try {
                return await Promise.race([n(e), r]);
            } finally {
                clearTimeout(t);
            }
        },
        a: async function (e, t) {
            let l;
            try {
                l = await e;
            } catch {
                return;
            }
            t(l);
        },
    },
);
