var n = l(477900),
    i = l(582128),
    a = l(855986),
    s = l(404938),
    o = l(331322),
    r = l(834730),
    d = l(683071),
    u = l(691885),
    c = l(486925),
    p = l(419490),
    g = l(627894),
    h = l(226640),
    C = l(636107),
    w = l(792996);
l.d(
    e,
    {},
    {
        default: function (t) {
            let { onClose: e, initialScope: l, initialAfterDays: x, ...f } = t,
                [b, y] = i.useState(l),
                [j, v] = i.useState(x),
                k = (0, h.mJ)(),
                m = (0, h.wz)(),
                D = (0, a.bG)(
                    [p.Ay],
                    () =>
                        (0, c.jD)(Object.values(p.Ay.getClips()), {
                            scope: b,
                            afterDays: j,
                            now: Date.now(),
                            excludedClipIds: p.Ay.getExportingClipIds(),
                        }).length,
                    [b, j],
                ),
                E = i.useCallback(() => {
                    (g.j1({ autoDeleteEnabled: !0, autoDeleteScope: b, autoDeleteAfterDays: j }), e());
                }, [b, j, e]);
            return (0, n.jsx)(s.a, {
                ...f,
                onClose: e,
                title: w.intl.string(C.default["6AJPpT"]),
                actions: [
                    { variant: "secondary", text: w.intl.string(w.t["ETE/oC"]), onClick: e },
                    D > 0
                        ? { variant: "critical-primary", text: w.intl.string(w.t.oyYWHE), onClick: E }
                        : { variant: "primary", text: w.intl.string(w.t["R3BPH+"]), onClick: E },
                ],
                children: (0, n.jsxs)(o.B, {
                    gap: 16,
                    children: [
                        (0, n.jsx)(r.E, {
                            variant: "body-sm/normal",
                            color: "text-subtle",
                            children: w.intl.string(C.default.wU98w0),
                        }),
                        (0, n.jsx)(d.w, {
                            type: "warning",
                            role: "status",
                            hidden: 0 === D,
                            message: w.intl.formatToPlainString(C.default["7rpTvT"], { count: D }),
                        }),
                        (0, n.jsx)(u.l, {
                            label: w.intl.string(C.default["7mnM5X"]),
                            options: k,
                            value: b,
                            onSelectionChange: y,
                            selectionMode: "single",
                            fullWidth: !0,
                        }),
                        (0, n.jsx)(u.l, {
                            label: w.intl.string(C.default.wwwOi1),
                            options: m,
                            value: j,
                            onSelectionChange: v,
                            selectionMode: "single",
                            fullWidth: !0,
                        }),
                    ],
                }),
            });
        },
    },
);
