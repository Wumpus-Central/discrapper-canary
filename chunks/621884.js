var i = n(477900),
    r = n(582128),
    l = n(598748),
    a = n(611599),
    u = n(382483),
    o = n(385113),
    s = n(288610),
    d = n(201718),
    c = n(287809),
    f = n(238490),
    h = n(187097),
    m = n(420928),
    p = n(979892);
let g = new a.Vy("ConjureWidgetCapture"),
    w = new Map();
function b() {
    return new Promise((e) => requestAnimationFrame(() => e()));
}
function v(e) {
    let { applicationId: t, generateImageRef: n } = e,
        l = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = l.current;
            if (null == e) return;
            let t = !1;
            return (
                (async function (e) {
                    (await b(),
                        await b(),
                        await Promise.all(Array.from(e.querySelectorAll("img")).map((e) => e.decode().catch(() => {}))),
                        t || n(e));
                })(e).catch(() => {}),
                () => {
                    t = !0;
                }
            );
        }, [n]),
        (0, i.jsx)("div", { ref: l, className: p.P, children: (0, i.jsx)(h.A, { applicationId: t }) })
    );
}
function x(e, t, n) {
    return new Promise((i, r) => {
        let l = setTimeout(() => r(Error(n)), t);
        e.then(
            (e) => {
                (clearTimeout(l), i(e));
            },
            (e) => {
                (clearTimeout(l), r(e));
            },
        );
    });
}
n.d(
    t,
    {},
    {
        captureConjureProfileWidget: async function (e, t) {
            let n,
                i,
                r = w.get(e);
            if (null == r) return { status: "unavailable" };
            try {
                [n, i] = await Promise.all([r(), x(t.resolveUploadUrl(), 12e3, "resolving the upload URL timed out")]);
            } catch (e) {
                return (
                    g.warn("widget capture preparation failed", { err: e }),
                    {
                        status: "failed",
                        message: e instanceof Error ? e.message : "preparing the widget capture failed",
                    }
                );
            }
            let l = null == t.onAccepted ? { uploadToken: void 0 } : await t.onAccepted();
            if (null == l) return { status: "unavailable" };
            let a = Math.round(n.width),
                u = Math.round(n.height),
                o = {
                    mode: "widget",
                    bounds: { x: 0, y: 0, width: a, height: u },
                    viewport: { width: a, height: u },
                    scale: 2,
                    devicePixelRatio: window.devicePixelRatio,
                    ...(null == t.build ? {} : { build: t.build }),
                    source: "dom",
                };
            try {
                let e = await (0, m.e)(i, n.blob, {
                    captureId: t.captureId,
                    meta: encodeURIComponent(JSON.stringify(o)),
                    build: t.build,
                    uploadToken: l.uploadToken,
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
            let { generateImage: n } = (0, s.R)({
                    renderComponent: (e) => (null == t ? null : (0, i.jsx)(v, { ...e, applicationId: t })),
                    imageOptions: { scale: 2, dpr: 1 },
                }),
                a = r.useRef(n);
            (r.useLayoutEffect(() => {
                a.current = n;
            }),
                r.useEffect(() => {
                    if (null == e || null == t) return;
                    let n = async () => {
                        let e = c.default.getCurrentUser();
                        if (null == e) throw Error("no signed-in user to render the widget for");
                        let n = Date.now();
                        await x(
                            Promise.all([
                                (0, u.un)(t, { force: !0 }),
                                d.A.fetchUserApplicationIdentitiesWithProfiles(e.id),
                            ]),
                            4e3,
                            "refreshing the widget data timed out",
                        ).catch((e) => g.warn("widget data refresh skipped", { err: e }));
                        let i = o.A.getConfig(t)?.surfaces;
                        if (
                            !(0, f.yZ)({
                                widgetTop: i?.[l.m.WIDGET_TOP] != null,
                                widgetBottom: i?.[l.m.WIDGET_BOTTOM] != null,
                                miniProfile: i?.[l.m.MINI_PROFILE] != null,
                            }).hasAny
                        )
                            throw Error("the deployed preview app has no profile widget surfaces");
                        let r = await x(
                                a.current(),
                                12e3 - (Date.now() - n),
                                "rendering the widget took longer than the capture allows",
                            ),
                            s = await createImageBitmap(r),
                            h = { width: s.width / 2, height: s.height / 2 };
                        return (s.close(), { blob: r, ...h });
                    };
                    return (
                        w.set(e, n),
                        () => {
                            w.get(e) === n && w.delete(e);
                        }
                    );
                }, [e, t]));
        },
    },
);
