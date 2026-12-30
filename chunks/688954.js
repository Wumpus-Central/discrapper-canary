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
                headers: a,
                ...s
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            function l(e) {
                let { ticket: i, baseUrl: l } = e,
                    o = `${l}${t}?${new URLSearchParams({ ticket: i, ...n })}`;
                return void 0 === r
                    ? fetch(o, { ...s, headers: a })
                    : fetch(o, {
                          ...s,
                          headers: { ...a, "content-type": "application/json" },
                          body: JSON.stringify(r),
                      });
            }
            let o = await l(await (0, i.BK)(e));
            return 401 !== o.status ? o : ((0, i.yn)(e), l(await (0, i.BK)(e)));
        },
    },
);
