var n = l(582128),
    a = l(476231),
    s = l(855986),
    r = l(343446),
    i = l(851245),
    c = l(671281);
l.d(
    t,
    {},
    {
        A: function (e, t, l) {
            let o = (0, s.bG)([r.A], () => r.A.hasLoadedExperiments),
                [u, A, d] = (0, s.yK)([c.A], () => [
                    c.A.getTemplateLayout(e, t, l),
                    c.A.isFetchingTemplate(e, t, l),
                    c.A.getTemplateFetchError(e, t, l),
                ]),
                p = (0, c.t)(t, l),
                C = (0, a.A)(() => l, [p]),
                g = null != t && o && null == d;
            return (
                n.useEffect(() => {
                    g && (0, i.J)({ tenantId: e, templateId: t, requestParams: C }).catch(() => {});
                }, [g, e, t, C]),
                { layout: u, loading: A, error: null == u ? d : null }
            );
        },
    },
);
