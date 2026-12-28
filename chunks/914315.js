var e = t(582128),
    i = t(855986),
    u = t(615606),
    c = t(233470),
    r = t(260498),
    a = t(200391),
    o = t(246338),
    d = t(913396);
t.d(
    l,
    {},
    {
        A: function (n, l) {
            let t = (0, o.w$)(n, l),
                s = (0, d.A)(t ? n : null),
                A = (0, u.q)(t ? n : null),
                g = t && null == s ? (A?.conjureProjectId ?? null) : null;
            e.useEffect(() => {
                null != g && (0, c.tF)([g]);
            }, [g]);
            let p = (0, i.bG)([r.Ay], () => (null != g ? r.Ay.getProject(g) : null), [g]),
                y = s ?? p ?? null,
                f = (0, a.A)(y?.id);
            return null != y && !f && (0, r.H_)(y) ? y : null;
        },
    },
);
