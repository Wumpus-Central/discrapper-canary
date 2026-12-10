var a = r(582128),
    e = r(858899),
    i = r(716594),
    c = r(949757),
    u = r(596556),
    l = r(639519),
    s = r(391712),
    f = r(233470);
r.d(
    n,
    {},
    {
        A: function (t) {
            let [n, r] = a.useState(!1),
                o = a.useRef(!1),
                d = a.useCallback(
                    async (n) => {
                        let a = (0, c.vt)(n);
                        if (null != a) return void (0, e.P0)({ text: a, variant: "critical" });
                        if (o.current) return;
                        ((o.current = !0), r(!0));
                        let d = null;
                        try {
                            ((d = await (0, f.gA)({})),
                                (0, u.ensureConnection)(d),
                                (0, u.r2)(d, s.A4),
                                await (0, i.hs)(d, n, n.name),
                                t(d));
                        } catch (t) {
                            if (null != d)
                                try {
                                    await (0, f.xx)(d);
                                } catch {}
                            (0, e.P0)({ text: null != d ? (0, i.TX)(t) : (0, l.mG)(t), variant: "critical" });
                        } finally {
                            ((o.current = !1), r(!1));
                        }
                    },
                    [t],
                );
            return { ...(0, c.yN)(d), importing: n };
        },
    },
);
