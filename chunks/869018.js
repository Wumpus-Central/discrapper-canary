var i = n(182025),
    r = n(534645),
    a = n(735769),
    s = n(153207),
    l = n(260498),
    o = n(722701),
    d = n(111256),
    u = n(373677),
    c = n(754027),
    _ = n(355028),
    E = n(165610);
n.d(
    t,
    {},
    {
        V: function (e) {
            let { known: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = l.Ay.getProject(e),
                f = n?.preview_application_id;
            if (null == f || (0, E.x1)((0, c.Rc)(f))) return;
            let A = l.Ay.getIntegrationStatus(e) ?? s.A.getIntegrationStatus(e);
            if (!t && (A?.preview_ready !== !0 || !0 !== A.has_activity)) return;
            let h = o.A.getPublishStatus(e),
                I = h?.views?.views ?? [],
                p = (0, u.ku)(n?.preview_supported_surfaces, I),
                m = h?.previewAppChannels ?? A?.preview_app_channels ?? [],
                g = (0, _.FO)((0, _.Fd)(["frame"], p, m, I), d.A.getOrder(e)),
                {
                    frameSurface: T,
                    view: S,
                    appChannel: N,
                } = (0, u.hv)(a.A.getProjectView(e).previewSelection, p, m, I, (0, _.n4)(g)),
                C = (0, c.Op)((0, c.jS)(n), T, S?.id ?? N);
            (0, r.a)(i.cu.CONJURE_PREVIEW_PREFETCH, f, C);
        },
    },
);
