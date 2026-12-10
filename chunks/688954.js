(e(323874), e(14289), e(35956));
var n = e(649121);
e.d(
    a,
    {},
    {
        h: async function (t, a) {
            let {
                query: e,
                json: i,
                headers: s,
                ...c
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            function r(t) {
                let { ticket: n, baseUrl: r } = t,
                    h = `${r}${a}?${new URLSearchParams({ ticket: n, ...e })}`;
                return void 0 === i
                    ? fetch(h, { ...c, headers: s })
                    : fetch(h, {
                          ...c,
                          headers: { ...s, "content-type": "application/json" },
                          body: JSON.stringify(i),
                      });
            }
            let h = await r(await (0, n.BK)(t));
            return 401 !== h.status ? h : ((0, n.yn)(t), r(await (0, n.BK)(t)));
        },
    },
);
