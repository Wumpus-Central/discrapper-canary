var r = i(582128),
    n = i(51906),
    a = i(855986),
    u = i(851767),
    s = i(287809),
    d = i(775434),
    c = i(318176);
function l(t) {
    let e,
        i =
            ((e = (0, a.bG)([s.default], () => s.default.getCurrentUser()?.id)),
            (0, a.bG)([u.A], () => null != e && (0, c.zj)(u.A.getUserProfile(e)), [e])),
        d = r.useRef(!1),
        [l, o] = r.useState(!1);
    return {
        adding: l,
        disabled: !i,
        add: () => {
            (0, n.yO)(
                (async function () {
                    if (!d.current && i) {
                        ((d.current = !0), o(!0));
                        try {
                            await t();
                        } finally {
                            ((d.current = !1), o(!1));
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
                    if ("guild" === t.install_scope)
                        return void (await new Promise((n) => i.turnOnServerWidget(r, e, t.id, n)));
                    (await (0, c.Gr)(r, i.showToast)) && ((0, d.DO)(r, !1), e());
                }
            });
        },
        x: l,
    },
);
