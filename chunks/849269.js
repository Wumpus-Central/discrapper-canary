var i,
    a = t(273626),
    l = t(155718),
    o = t(688810),
    c = t(429913),
    r = t(20015),
    u = t(723702),
    d = t(933958),
    p = t(211449),
    s = t(988534),
    A = t(685399),
    E = t(969151),
    _ = t(847381),
    m = t(435582),
    y = t(902439),
    f = t(620148),
    h = t(283488),
    I = t(487887),
    v = t(652215),
    T = (((i = {})[(i.START = 0)] = "START"), (i[(i.JOIN = 1)] = "JOIN"), (i[(i.LEAVE = 2)] = "LEAVE"), i);
function b(e, n) {
    if (!((0, r.n)(e, v.gfo.EMBEDDED_RELEASED) || (0, r.n)(e, v.gfo.EMBEDDED_FIRST_PARTY))) return;
    let t = n.client_platform_config[(0, _.A)((0, u.R0)())].release_phase;
    return I.qG.includes(t) ? t.replace("_", " ").replace(/(^\w|\s\w)/g, (e) => e.toUpperCase()) : void 0;
}
function L(e) {
    let { context: n, applicationId: t, fetchesApplication: i = !0 } = e,
        a = 0,
        l = "channel" === n.type ? n.channel : void 0,
        o = (0, y.A)(),
        r = (0, f.A)({ fetchesApplication: i }),
        u = (0, c.h)(t, i),
        d = (0, A.Ay)(l).find((e) => {
            let { embeddedActivity: n } = e;
            return null != u && u.id === n.applicationId;
        });
    if (null == u) return a;
    let p = (0, E.H)(o?.location);
    return (null != l && p === l.id && r?.id === u.id ? (a = 2) : null != d && (a = 1), a);
}
function g(e) {
    let {
            application: n,
            context: t,
            locationObject: i,
            onActivityItemSelectedProp: l,
            launchingComponentId: c,
            commandOrigin: r,
            sectionName: u,
            source: A,
            fetchesApplication: E = !0,
            customId: _,
            referrerId: m,
            onConfirmActivityLaunchChecksAlertOpen: f,
        } = e,
        h = n?.id ?? "",
        I = L({ context: t, applicationId: h, fetchesApplication: E }),
        { analyticsLocations: v } = (0, o.Ay)(),
        T = (0, y.A)();
    if (null == n)
        return () => {
            l?.({ applicationId: "" });
        };
    switch (I) {
        case 0:
            return async () => {
                (await a.A.launch({
                    applicationId: h,
                    channelId: "channel" === t.type ? t.channel.id : null,
                    locationObject: i,
                    analyticsLocations: v,
                    componentId: c,
                    commandOrigin: r,
                    sectionName: u,
                    source: A,
                    customId: _,
                    referrerId: m,
                    onConfirmActivityLaunchChecksAlertOpen: f,
                })) && l?.({ applicationId: h });
            };
        case 1:
            return async () => {
                d.Ay.isLaunchingActivity() ||
                    ((await (0, p.A)({
                        applicationId: h,
                        activityChannelId: "channel" === t.type ? t.channel.id : void 0,
                        locationObject: i,
                        analyticsLocations: v,
                        componentId: c,
                        sectionName: u,
                        source: A,
                        customId: _,
                        referrerId: m,
                    })) &&
                        (await l?.({ applicationId: h })));
            };
        case 2:
            return () => {
                d.Ay.isLaunchingActivity() ||
                    (null != T && (0, s.d)({ location: T.location, applicationId: h }), l?.({ applicationId: h }));
            };
    }
}
t.d(
    n,
    {},
    {
        Ay: function (e) {
            let {
                    activityItem: n,
                    context: t,
                    locationObject: i,
                    onActivityItemSelected: a,
                    assetNames: o = ["embedded_cover"],
                    backgroundResolution: c = 250,
                    launchingComponentId: r,
                    commandOrigin: d,
                    source: p,
                } = e,
                { application: s, activity: E } = n,
                y = E.client_platform_config[(0, _.A)((0, u.R0)())],
                f = Date.now(),
                I =
                    null != y.label_until &&
                    f < Date.parse(y.label_until) &&
                    null != y.label_from &&
                    f > Date.parse(y.label_from),
                v = (0, h.A)({ applicationId: s.id, size: c, names: o, format: "webp" }),
                T =
                    null != E.activity_preview_video_asset_id
                        ? (0, m.A)(s.id, E.activity_preview_video_asset_id)
                        : null,
                w = (0, A.Ay)("channel" === t.type ? t.channel : void 0).find((e) => {
                    let { embeddedActivity: n } = e;
                    return s.id === n.applicationId;
                }),
                C = L({ context: t, applicationId: s.id }),
                R = g({
                    application: n.application,
                    context: t,
                    locationObject: i,
                    onActivityItemSelectedProp: a,
                    launchingComponentId: r,
                    commandOrigin: d,
                    source: p,
                }),
                S = b(s, n.activity);
            return {
                imageBackground: v,
                videoUrl: T,
                joinableEmbeddedApp: w,
                activityAction: C,
                onActivityItemSelected: R,
                labelType: I ? y.label_type : l.Hr.NONE,
                staffReleasePhase: S,
            };
        },
        Hq: L,
        l$: b,
        o6: T,
        wK: g,
    },
);
