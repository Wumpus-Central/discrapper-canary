async function n(e) {
    return { answered: !0, value: await e };
}
t.d(
    l,
    {},
    {
        W: async function (e) {
            let l,
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15e3;
            if (null == t) return n(e);
            let a = new Promise((e) => {
                l = setTimeout(() => e({ answered: !1 }), t);
            });
            try {
                return await Promise.race([n(e), a]);
            } finally {
                clearTimeout(l);
            }
        },
        a: async function (e, l) {
            let t;
            try {
                t = await e;
            } catch {
                return;
            }
            l(t);
        },
    },
);
