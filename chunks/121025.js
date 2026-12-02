var n = a(477900),
    i = a(582128),
    l = a(404938),
    o = a(123292),
    d = a(771871),
    r = a(747016),
    m = a(129230),
    s = a(286980),
    c = a(792205),
    u = a(652215),
    N = a(792996);
a.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                { device: a, hardwareId: v, certifiedDeviceMetadata: p, onClose: y, transitionState: _ } = e,
                [f, T] = i.useState(c.f[a.type]),
                D = null != p ? "New Audio Device Detected - Certified" : "New Audio Device Detected - Not Certified",
                {
                    handleSwitch: U,
                    handleDontSwitch: A,
                    handleIgnore: h,
                } = (0, s.t_)({
                    device: a,
                    switchDeviceLocation: "New Audio Device Detected Modal",
                    onMount: () =>
                        m.default.track(u.HAw.OPEN_MODAL, {
                            type: D,
                            device_name: (0, s.eq)(a, p),
                            device_hardware_id: (0, r.A)(v),
                        }),
                    onIgnore: () =>
                        m.default.track(u.HAw.MODAL_DISMISSED, {
                            type: D,
                            location_object: a.displayName,
                            device_hardware_id: (0, r.A)(v),
                            dismiss_type: "permanent",
                        }),
                }),
                k = null != p ? N.intl.string(N.t.kiqvHd) : N.intl.string(N.t.AbnGI5);
            switch (a.type) {
                case c.E.INPUT:
                    t =
                        null != p
                            ? N.intl.format(N.t.NqNqy2, { vendorName: p.vendor.name, modelName: p.model.name })
                            : N.intl.format(N.t.stSaRi, { name: a.displayName });
                    break;
                case c.E.OUTPUT:
                    t =
                        null != p
                            ? N.intl.format(N.t.uPgqIA, { vendorName: p.vendor.name, modelName: p.model.name })
                            : N.intl.format(N.t.jyhYp1, { name: a.displayName });
                    break;
                case c.E.INPUT_AND_OUTPUT:
                    t =
                        null != p
                            ? N.intl.format(N.t["4Xyzxy"], { vendorName: p.vendor.name, modelName: p.model.name })
                            : N.intl.format(N.t.Z7XQcr, { name: a.displayName });
            }
            return (0, n.jsx)(l.a, {
                title: k,
                subtitle: t,
                actions: [
                    {
                        text: N.intl.string(N.t.vPBgq7),
                        variant: "secondary",
                        onClick: () => {
                            (A(), y());
                        },
                    },
                    {
                        text: N.intl.string(N.t.ydkoDT),
                        variant: "primary",
                        onClick: () => {
                            (U(f), y());
                        },
                    },
                ],
                actionBarInput: (0, n.jsx)(o.Q, {
                    text: N.intl.format(N.t.cwS3E6, { device: a.displayName }),
                    onClick: () => {
                        (h(), y());
                    },
                }),
                onClose: y,
                transitionState: _,
                children:
                    a.type === c.E.INPUT_AND_OUTPUT &&
                    (0, n.jsx)(d.z, {
                        value: f,
                        onChange: T,
                        options: [
                            { name: N.intl.string(N.t.vhxqwT), value: c.f.INPUT_AND_OUTPUT },
                            { name: N.intl.string(N.t["Kqs9+J"]), value: c.f.INPUT },
                            { name: N.intl.string(N.t.GGlM3e), value: c.f.OUTPUT },
                        ],
                    }),
            });
        },
    },
);
