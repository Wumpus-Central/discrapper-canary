var i = n(626584),
    r = n(723702),
    a = n(264572).hp;
n.d(
    t,
    {},
    {
        b: function (e) {
            let t = new i.A(`RPCServer:${e.name.toUpperCase()}GSI`),
                s = null,
                l = null,
                o = 0,
                d = null;
            function c() {
                return `/${e.name}-gsi-${e.channel}`;
            }
            function u(e, t) {
                (e.setHeader("Connection", "close"), e.writeHead(t), e.end());
            }
            return {
                getGsiPath: c,
                ensureGsiConfigInstalled: async function (i) {
                    e.isEnabled() &&
                        (null != d && (await d),
                        (d = (async () => {
                            if (!(0, r.uF)()) return;
                            if (!i) {
                                s = null;
                                let n = await e.deleteConfig();
                                t.info(`GSI config removal ${n ? "succeeded" : "failed"}`);
                                return;
                            }
                            let { default: a } = await n.e(106787).then(n.bind(n, 33006)),
                                l = a.getPort();
                            if (null == l) return void t.info("RPC server not ready yet; deferring GSI config install");
                            s = (await e.readToken()) ?? window.crypto.randomUUID().replace(/-/g, "");
                            let o = `http://127.0.0.1:${l}${c()}`;
                            try {
                                let n = await e.writeConfig(o, s);
                                t.info(`GSI config install ${n ? "succeeded" : "skipped"}`);
                            } catch (e) {
                                t.warn("GSI config install failed", e);
                            }
                        })()),
                        await d);
                },
                registerGsiHandler: function (e) {
                    ((l = e), (o = 0));
                },
                unregisterGsiHandler: function () {
                    l = null;
                },
                handleGsiRequest: function (e, n) {
                    let i = l;
                    if (null == i) return void u(n, 403);
                    if (null == s) return void u(n, 503);
                    let r = e.headers();
                    if (!(r["user-agent"] ?? "").startsWith("Valve/Steam HTTP Client")) return void u(n, 403);
                    let d = Number(r["content-length"] ?? 0 / 0);
                    if (!Number.isFinite(d) || d > 524288) return void u(n, 413);
                    let c = "",
                        _ = 0,
                        E = !1;
                    (e.on("data", (e) => {
                        if (E) return;
                        let t = String(e);
                        if ((_ += a.byteLength(t)) > 524288) {
                            ((E = !0), u(n, 413));
                            return;
                        }
                        c += t;
                    }),
                        e.on("error", () => {}),
                        e.on("end", () => {
                            let e;
                            if (!E) {
                                try {
                                    e = JSON.parse(c);
                                } catch (e) {
                                    u(n, 400);
                                    return;
                                }
                                if ("string" != typeof e?.auth?.token || e.auth.token !== s) {
                                    (++o >= 5 &&
                                        (t.warn("Too many bad GSI requests; unregistering handler for this session"),
                                        (l = null)),
                                        u(n, 401));
                                    return;
                                }
                                (n.writeHead(200), n.end());
                                try {
                                    i(e);
                                } catch (e) {
                                    t.warn("GSI payload handler threw", e);
                                }
                            }
                        }));
                },
            };
        },
    },
);
