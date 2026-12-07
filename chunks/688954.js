(n(323874), n(14289), n(35956));
var i = n(649121);
n.d(
    t,
    {},
    {
        h: async function (e, t) {
            let {
                query: n,
                json: r,
                headers: s,
                ...l
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            function a(e) {
                let { ticket: i, baseUrl: a } = e,
                    u = `${a}${t}?${new URLSearchParams({ ticket: i, ...n })}`;
                return void 0 === r
                    ? fetch(u, { ...l, headers: s })
                    : fetch(u, {
                          ...l,
                          headers: { ...s, "content-type": "application/json" },
                          body: JSON.stringify(r),
                      });
            }
            let u = await a(await (0, i.BK)(e));
            return 401 !== u.status ? u : ((0, i.yn)(e), a(await (0, i.BK)(e)));
        },
    },
);
