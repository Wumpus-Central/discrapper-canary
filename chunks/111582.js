var i = a(582128),
    r = a(858899),
    n = a(447590),
    c = a(949757);
a.d(
    e,
    {},
    {
        A: function (t) {
            let [e, a] = i.useState(!1),
                l = i.useRef(!1),
                u = i.useCallback(
                    async (e) => {
                        let i = (0, c.vt)(e);
                        if (null != i) return void (0, r.P0)({ text: i, variant: "critical" });
                        if (!l.current) {
                            ((l.current = !0), a(!0));
                            try {
                                let a = await (0, n.A)({
                                    guildId: null,
                                    modelSettings: null,
                                    archive: e,
                                    fileName: e.name,
                                });
                                t(a);
                            } catch (t) {
                                (0, r.P0)({ text: (0, n.y)(t), variant: "critical" });
                            } finally {
                                ((l.current = !1), a(!1));
                            }
                        }
                    },
                    [t],
                );
            return { ...(0, c.yN)(u), importing: e };
        },
    },
);
