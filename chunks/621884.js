var n = i(477900),
    r = i(582128),
    a = i(598748),
    l = i(611599),
    u = i(382483),
    o = i(385113),
    s = i(288610),
    d = i(201718),
    c = i(287809),
    f = i(238490),
    h = i(187097),
    m = i(420928),
    p = i(979892);
let g = new l.Vy("ConjureWidgetCapture"),
    w = new Map();
function b() {
    return new Promise((e) => requestAnimationFrame(() => e()));
}
function v(e) {
    let { applicationId: t, generateImageRef: i } = e,
        a = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = a.current;
            if (null == e) return;
            let t = !1;
            return (
                (async function (e) {
                    (await b(),
                        await b(),
                        await Promise.all(Array.from(e.querySelectorAll("img")).map((e) => e.decode().catch(() => {}))),
                        t || i(e));
                })(e).catch(() => {}),
                () => {
                    t = !0;
                }
            );
        }, [i]),
        (0, n.jsx)("div", { ref: a, className: p.P, children: (0, n.jsx)(h.A, { applicationId: t }) })
    );
}
function x(e, t, i) {
    return new Promise((n, r) => {
        let a = setTimeout(() => r(Error(i)), t);
        e.then(
            (e) => {
                (clearTimeout(a), n(e));
            },
            (e) => {
                (clearTimeout(a), r(e));
            },
        );
    });
}
i.d(
    t,
    {},
    {
        captureConjureProfileWidget: async function (e, t) {
            let i,
                n,
                r = w.get(e);
            if (null == r) return { status: "unavailable" };
            try {
                [i, n] = await Promise.all([r(), x(t.resolveUploadUrl(), 12e3, "resolving the upload URL timed out")]);
            } catch (e) {
                return (
                    g.warn("widget capture preparation failed", { err: e }),
                    {
                        status: "failed",
                        message: e instanceof Error ? e.message : "preparing the widget capture failed",
                    }
                );
            }
            let a = null == t.onAccepted ? { uploadToken: void 0 } : await t.onAccepted();
            if (null == a) return { status: "unavailable" };
            let l = Math.round(i.width),
                u = Math.round(i.height),
                o = {
                    mode: "widget",
                    bounds: { x: 0, y: 0, width: l, height: u },
                    viewport: { width: l, height: u },
                    scale: 2,
                    devicePixelRatio: window.devicePixelRatio,
                    ...(null == t.build ? {} : { build: t.build }),
                    source: "dom",
                };
            try {
                let e = await (0, m.e)(n, i.blob, {
                    captureId: t.captureId,
                    meta: encodeURIComponent(JSON.stringify(o)),
                    build: t.build,
                    uploadToken: a.uploadToken,
                });
                if (!e.ok) return { status: "failed", message: `the widget upload was refused (${e.status})` };
            } catch (e) {
                return (
                    g.warn("widget upload failed", { err: e }),
                    { status: "failed", message: "the widget upload failed" }
                );
            }
            return { status: "accepted" };
        },
        k: function (e, t) {
            let { generateImage: i } = (0, s.R)({
                    renderComponent: (e) => (null == t ? null : (0, n.jsx)(v, { ...e, applicationId: t })),
                    imageOptions: { scale: 2, dpr: 1 },
                }),
                l = r.useRef(i);
            (r.useLayoutEffect(() => {
                l.current = i;
            }),
                r.useEffect(() => {
                    if (null == e || null == t) return;
                    let i = async () => {
                        let e = c.default.getCurrentUser();
                        if (null == e) throw Error("no signed-in user to render the widget for");
                        let i = Date.now();
                        await x(
                            Promise.all([
                                (0, u.un)(t, { force: !0 }),
                                d.A.fetchUserApplicationIdentitiesWithProfiles(e.id),
                            ]),
                            4e3,
                            "refreshing the widget data timed out",
                        ).catch((e) => g.warn("widget data refresh skipped", { err: e }));
                        let n = o.A.getConfig(t)?.surfaces;
                        if (
                            !(0, f.yZ)({
                                widgetTop: n?.[a.m.WIDGET_TOP] != null,
                                widgetBottom: n?.[a.m.WIDGET_BOTTOM] != null,
                                miniProfile: n?.[a.m.MINI_PROFILE] != null,
                            }).hasAny
                        )
                            throw Error("the deployed preview app has no profile widget surfaces");
                        let r = await x(
                                l.current(),
                                12e3 - (Date.now() - i),
                                "rendering the widget took longer than the capture allows",
                            ),
                            s = await createImageBitmap(r),
                            h = { width: s.width / 2, height: s.height / 2 };
                        return (s.close(), { blob: r, ...h });
                    };
                    return (
                        w.set(e, i),
                        () => {
                            w.get(e) === i && w.delete(e);
                        }
                    );
                }, [e, t]));
        },
    },
);
