var i = n(182025),
    r = n(534645),
    a = n(735769),
    s = n(153207),
    l = n(260498),
    o = n(722701),
    d = n(373677),
    c = n(754027),
    u = n(165610);
n.d(
    t,
    {},
    {
        V: function (e) {
            let { known: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = l.Ay.getProject(e),
                _ = n?.preview_application_id;
            if (null == _ || (0, u.x1)((0, c.Rc)(_))) return;
            let E = l.Ay.getIntegrationStatus(e) ?? s.A.getIntegrationStatus(e);
            if (!t && (E?.preview_ready !== !0 || !0 !== E.has_activity)) return;
            let A = o.A.getPublishStatus(e),
                f = A?.views?.views ?? [],
                {
                    frameSurface: h,
                    view: I,
                    appChannel: p,
                } = (0, d.hv)(
                    a.A.getProjectView(e).previewSelection,
                    (0, d.ku)(n?.preview_supported_surfaces, f),
                    A?.previewAppChannels ?? E?.preview_app_channels ?? [],
                    f,
                ),
                m = (0, c.Op)((0, c.jS)(n), h, I?.id ?? p);
            (0, r.a)(i.cu.CONJURE_PREVIEW_PREFETCH, _, m);
        },
    },
);
