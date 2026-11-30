var a = r(582128),
    i = r(858899),
    e = r(949757),
    c = r(540665),
    l = r(639519),
    u = r(391712),
    s = r(233470),
    f = r(258576),
    d = r(792996);
r.d(
    n,
    {},
    {
        A: function (t) {
            let [n, r] = a.useState(!1),
                o = a.useRef(!1),
                v = a.useCallback(
                    async (n) => {
                        let a = (0, e.vt)(n);
                        if (null != a) return void (0, i.P0)({ text: a, variant: "critical" });
                        if (o.current) return;
                        ((o.current = !0), r(!0));
                        let v = null;
                        try {
                            ((v = await (0, s.gA)({})),
                                (0, c.ensureConnection)(v),
                                (0, c.r2)(v, u.A4),
                                await (0, e.Hj)(v, n, d.intl.string(f.default["LUc7/5"])),
                                t(v));
                        } catch (t) {
                            if (null != v)
                                try {
                                    await (0, s.xx)(v);
                                } catch {}
                            (0, i.P0)({
                                text: null != v ? d.intl.string(f.default["Q+l4Hv"]) : (0, l.mG)(t),
                                variant: "critical",
                            });
                        } finally {
                            ((o.current = !1), r(!1));
                        }
                    },
                    [t],
                );
            return { ...(0, e.yN)(v), importing: n };
        },
    },
);
