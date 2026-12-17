var n = r(435558),
    l = r(620632),
    a = r(73153),
    i = r(627784),
    c = r(671281),
    s = r(652215);
let u = ["request_params"];
function o(e) {
    return (0, n.isObject)(e)
        ? (0, n.isArray)(e)
            ? e.map(o)
            : (0, n.reduce)(
                  e,
                  (e, t, r) => {
                      let l = (0, n.camelCase)(r);
                      return u.includes(r) ? { ...e, [l]: t } : { ...e, [l]: o(t) };
                  },
                  {},
              )
        : e;
}
r.d(
    t,
    {},
    {
        J: async function (e) {
            let { tenantId: t, templateId: r, abortSignal: n, requestParams: u } = e;
            if (!c.A.isFetchingTemplate(t, r, u))
                try {
                    a.h.dispatch({
                        type: "LAYOUT_SYSTEM_TEMPLATE_FETCH",
                        tenantId: t,
                        templateId: r,
                        requestParams: u,
                    });
                    let e = await l.Bo.get({
                        url: s.Rsh.LAYOUT_SYSTEM_TEMPLATE(t, r),
                        rejectWithError: !0,
                        signal: n,
                        query: u,
                    });
                    a.h.dispatch({
                        type: "LAYOUT_SYSTEM_TEMPLATE_FETCH_SUCCESS",
                        tenantId: t,
                        templateId: r,
                        requestParams: u,
                        layout: o(e.body),
                    });
                } catch (n) {
                    let e = new i.LG(n);
                    throw (
                        a.h.dispatch({
                            type: "LAYOUT_SYSTEM_TEMPLATE_FETCH_FAILURE",
                            tenantId: t,
                            templateId: r,
                            requestParams: u,
                            apiError: e,
                        }),
                        e
                    );
                }
        },
        v: async function (e) {
            let { tenantId: t, layoutId: r, abortSignal: n } = e;
            if (!c.A.isFetchingLayout(t, r))
                try {
                    a.h.dispatch({ type: "LAYOUT_SYSTEM_FETCH", tenantId: t, layoutId: r });
                    let e = await l.Bo.get({ url: s.Rsh.LAYOUT_SYSTEM(t, r), rejectWithError: !0, signal: n });
                    a.h.dispatch({ type: "LAYOUT_SYSTEM_FETCH_SUCCESS", tenantId: t, layout: o(e.body) });
                } catch (n) {
                    let e = new i.LG(n);
                    throw (
                        a.h.dispatch({ type: "LAYOUT_SYSTEM_FETCH_FAILURE", tenantId: t, layoutId: r, apiError: e }), e
                    );
                }
        },
    },
);
