var r = i(582128),
    a = i(51906),
    n = i(855986),
    u = i(851767),
    s = i(287809),
    d = i(383134),
    c = i(318176);
function l(t) {
    let e,
        i =
            ((e = (0, n.bG)([s.default], () => s.default.getCurrentUser()?.id)),
            (0, n.bG)([u.A], () => null != e && (0, c.zj)(u.A.getUserProfile(e)), [e])),
        d = r.useRef(!1),
        [l, f] = r.useState(!1);
    return {
        adding: l,
        disabled: !i,
        add: () => {
            (0, a.yO)(
                (async function () {
                    if (!d.current && i) {
                        ((d.current = !0), f(!0));
                        try {
                            await t();
                        } finally {
                            ((d.current = !1), f(!1));
                        }
                    }
                })(),
            );
        },
    };
}
i.d(
    e,
    {},
    {
        A: function (t, e, i) {
            return l(async () => {
                let r = t.application_id;
                if (!(0, c.mV)(r)) {
                    if ("guild" === t.install_scope) return void (await new Promise((a) => i(r, e, t.id, a)));
                    (await (0, c.Gr)(r)) && ((0, d.D)(r, !1), e());
                }
            });
        },
        x: l,
    },
);
