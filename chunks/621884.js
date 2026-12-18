var i = n(477900),
    r = n(582128),
    l = n(611599),
    a = n(382483),
    u = n(385113),
    o = n(288610),
    s = n(201718),
    d = n(287809),
    c = n(238490),
    f = n(187097),
    h = n(420928),
    p = n(979892);
let m = new l.Vy("ConjureWidgetCapture"),
    g = new Map();
function w() {
    return new Promise((e) => requestAnimationFrame(() => e()));
}
function b(e) {
    let { applicationId: t, generateImageRef: n } = e,
        l = r.useRef(null);
    return (
        r.useEffect(() => {
            let e = l.current;
            if (null == e) return;
            let t = !1;
            return (
                (async function (e) {
                    (await w(),
                        await w(),
                        await Promise.all(Array.from(e.querySelectorAll("img")).map((e) => e.decode().catch(() => {}))),
                        t || n(e));
                })(e).catch(() => {}),
                () => {
                    t = !0;
                }
            );
        }, [n]),
        (0, i.jsx)("div", { ref: l, className: p.P, children: (0, i.jsx)(f.A, { applicationId: t }) })
    );
}
function v(e, t, n) {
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
                r = g.get(e);
            if (null == r) return { status: "unavailable" };
            try {
                [n, i] = await Promise.all([r(), v(t.resolveUploadUrl(), 12e3, "resolving the upload URL timed out")]);
            } catch (e) {
                return (
                    m.warn("widget capture preparation failed", { err: e }),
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
                let e = await (0, h.e)(i, n.blob, {
                    captureId: t.captureId,
                    meta: encodeURIComponent(JSON.stringify(o)),
                    build: t.build,
                    uploadToken: l.uploadToken,
                });
                if (!e.ok) return { status: "failed", message: `the widget upload was refused (${e.status})` };
            } catch (e) {
                return (
                    m.warn("widget upload failed", { err: e }),
                    { status: "failed", message: "the widget upload failed" }
                );
            }
            return { status: "accepted" };
        },
        k: function (e, t) {
            let { generateImage: n } = (0, o.R)({
                    renderComponent: (e) => (null == t ? null : (0, i.jsx)(b, { ...e, applicationId: t })),
                    imageOptions: { scale: 2, dpr: 1 },
                }),
                l = r.useRef(n);
            (r.useLayoutEffect(() => {
                l.current = n;
            }),
                r.useEffect(() => {
                    if (null == e || null == t) return;
                    let n = async () => {
                        let e = d.default.getCurrentUser();
                        if (null == e) throw Error("no signed-in user to render the widget for");
                        let n = Date.now();
                        await v(
                            Promise.all([
                                (0, a.un)(t, { force: !0 }),
                                s.A.fetchUserApplicationIdentitiesWithProfiles(e.id),
                            ]),
                            4e3,
                            "refreshing the widget data timed out",
                        ).catch((e) => m.warn("widget data refresh skipped", { err: e }));
                        let i = u.A.getConfig(t)?.surfaces;
                        if (!(0, c.yZ)(i).hasAny)
                            throw Error("the deployed preview app has no profile widget surfaces");
                        let r = await v(
                                l.current(),
                                12e3 - (Date.now() - n),
                                "rendering the widget took longer than the capture allows",
                            ),
                            o = await createImageBitmap(r),
                            f = { width: o.width / 2, height: o.height / 2 };
                        return (o.close(), { blob: r, ...f });
                    };
                    return (
                        g.set(e, n),
                        () => {
                            g.get(e) === n && g.delete(e);
                        }
                    );
                }, [e, t]));
        },
    },
);
