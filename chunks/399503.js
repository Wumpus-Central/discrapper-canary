var n = i(477900),
    a = i(582128),
    r = i(598748),
    l = i(611599),
    u = i(382483),
    o = i(385113),
    s = i(288610),
    d = i(201718),
    c = i(287809),
    f = i(238490),
    h = i(409478),
    m = i(420928),
    p = i(979892);
let g = new l.Vy("ConjureWidgetCapture"),
    w = new Map();
function A() {
    return new Promise((e) => requestAnimationFrame(() => e()));
}
function v(e) {
    let { applicationId: t, generateImageRef: i } = e,
        r = a.useRef(null);
    return (
        a.useEffect(() => {
            let e = r.current;
            if (null == e) return;
            let t = !1;
            return (
                (async function (e) {
                    (await A(),
                        await A(),
                        await Promise.all(Array.from(e.querySelectorAll("img")).map((e) => e.decode().catch(() => {}))),
                        t || i(e));
                })(e).catch(() => {}),
                () => {
                    t = !0;
                }
            );
        }, [i]),
        (0, n.jsx)("div", { ref: r, className: p.P, children: (0, n.jsx)(h.A, { applicationId: t }) })
    );
}
function x(e, t, i) {
    return new Promise((n, a) => {
        let r = setTimeout(() => a(Error(i)), t);
        e.then(
            (e) => {
                (clearTimeout(r), n(e));
            },
            (e) => {
                (clearTimeout(r), a(e));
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
                a = w.get(e);
            if (null == a) return { status: "unavailable" };
            try {
                [i, n] = await Promise.all([a(), x(t.resolveUploadUrl(), 12e3, "resolving the upload URL timed out")]);
            } catch (e) {
                return (
                    g.warn("widget capture preparation failed", { err: e }),
                    {
                        status: "failed",
                        message: e instanceof Error ? e.message : "preparing the widget capture failed",
                    }
                );
            }
            let r = null == t.onAccepted ? { uploadToken: void 0 } : await t.onAccepted();
            if (null == r) return { status: "unavailable" };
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
                    uploadToken: r.uploadToken,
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
                l = a.useRef(i);
            (a.useLayoutEffect(() => {
                l.current = i;
            }),
                a.useEffect(() => {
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
                                widgetTop: n?.[r.m.WIDGET_TOP] != null,
                                widgetBottom: n?.[r.m.WIDGET_BOTTOM] != null,
                                miniProfile: n?.[r.m.MINI_PROFILE] != null,
                            }).hasAny
                        )
                            throw Error("the deployed preview app has no profile widget surfaces");
                        let a = await x(
                                l.current(),
                                12e3 - (Date.now() - i),
                                "rendering the widget took longer than the capture allows",
                            ),
                            s = await createImageBitmap(a),
                            h = { width: s.width / 2, height: s.height / 2 };
                        return (s.close(), { blob: a, ...h });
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
