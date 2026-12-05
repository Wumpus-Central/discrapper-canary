class i extends Error {
    constructor() {
        super("Discover request aborted");
    }
}
n.d(
    t,
    {},
    {
        D: async function (e, t) {
            let n,
                { signal: r } = e,
                a = !1,
                s = setTimeout(() => {
                    ((a = !0), e.abort());
                }, 3e4);
            try {
                return await new Promise((e, s) => {
                    ((n = () => s(a ? new i() : Error("Discover request aborted"))),
                    r.addEventListener("abort", n, { once: !0 }),
                    r.aborted)
                        ? n()
                        : (async function () {
                              try {
                                  e(await t());
                              } catch (e) {
                                  s(e);
                              }
                          })();
                });
            } finally {
                (clearTimeout(s), null != n && r.removeEventListener("abort", n));
            }
        },
        T: i,
    },
);
