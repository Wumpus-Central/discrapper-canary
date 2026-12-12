var t = e(582128),
    i = e(855986),
    u = e(615606),
    c = e(233470),
    r = e(260498),
    o = e(200391),
    a = e(246338),
    d = e(913396);
e.d(
    n,
    {},
    {
        A: function (l, n) {
            let e = (0, a.w$)(l, n),
                s = (0, d.A)(e ? l : null),
                A = (0, u.q)(e ? l : null),
                g = e && null == s ? (A?.conjureProjectId ?? null) : null;
            t.useEffect(() => {
                null != g && (0, c.tF)([g]);
            }, [g]);
            let p = (0, i.bG)([r.Ay], () => (null != g ? r.Ay.getProject(g) : null), [g]),
                y = s ?? p ?? null,
                f = (0, o.A)(y?.id);
            return null != y && !f && (0, r.H_)(y) ? y : null;
        },
    },
);
