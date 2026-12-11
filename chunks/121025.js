var n = a(477900),
    i = a(582128),
    l = a(404938),
    d = a(123292),
    o = a(771871),
    r = a(143133),
    m = a(747016),
    s = a(129230),
    c = a(286980),
    u = a(792205),
    N = a(652215),
    p = a(146587),
    v = a(290782);
a.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                { device: a, hardwareId: f, certifiedDeviceMetadata: y, onClose: _, transitionState: T } = e,
                [U, D] = i.useState(u.f[a.type]),
                A = null != y ? "New Audio Device Detected - Certified" : "New Audio Device Detected - Not Certified",
                {
                    handleSwitch: h,
                    handleDontSwitch: k,
                    handleIgnore: w,
                } = (0, c.t_)({
                    device: a,
                    switchDeviceLocation: "New Audio Device Detected Modal",
                    onMount: () =>
                        s.default.track(N.HAw.OPEN_MODAL, {
                            type: A,
                            device_name: (0, c.eq)(a, y),
                            device_hardware_id: (0, m.A)(f),
                        }),
                    onIgnore: () =>
                        s.default.track(N.HAw.MODAL_DISMISSED, {
                            type: A,
                            location_object: a.displayName,
                            device_hardware_id: (0, m.A)(f),
                            dismiss_type: "permanent",
                        }),
                }),
                P = null != y ? p.intl.string(p.t.kiqvHd) : p.intl.string(p.t.AbnGI5);
            switch (a.type) {
                case u.E.INPUT:
                    t =
                        null != y
                            ? p.intl.format(p.t.NqNqy2, { vendorName: y.vendor.name, modelName: y.model.name })
                            : p.intl.format(p.t.stSaRi, { name: a.displayName });
                    break;
                case u.E.OUTPUT:
                    t =
                        null != y
                            ? p.intl.format(p.t.uPgqIA, { vendorName: y.vendor.name, modelName: y.model.name })
                            : p.intl.format(p.t.jyhYp1, { name: a.displayName });
                    break;
                case u.E.INPUT_AND_OUTPUT:
                    t =
                        null != y
                            ? p.intl.format(p.t["4Xyzxy"], { vendorName: y.vendor.name, modelName: y.model.name })
                            : p.intl.format(p.t.Z7XQcr, { name: a.displayName });
            }
            return (0, n.jsx)(l.a, {
                title: P,
                subtitle: t,
                actions: [
                    {
                        text: p.intl.string(p.t.vPBgq7),
                        variant: "secondary",
                        onClick: () => {
                            (k(), _());
                        },
                    },
                    {
                        text: p.intl.string(p.t.ydkoDT),
                        variant: "primary",
                        onClick: () => {
                            (h(U), _());
                        },
                    },
                ],
                actionBarInput: (0, n.jsx)(d.Q, {
                    text: p.intl.format(p.t.cwS3E6, { device: a.displayName }),
                    onClick: () => {
                        (w(), _());
                    },
                }),
                onClose: _,
                transitionState: T,
                children:
                    a.type === u.E.INPUT_AND_OUTPUT &&
                    (0, n.jsx)(o.z, {
                        value: U,
                        onChange: D,
                        options: [
                            { name: p.intl.string(p.t.vhxqwT), value: u.f.INPUT_AND_OUTPUT },
                            { name: p.intl.string((0, r.dU)(p.t["Kqs9+J"], v.default.QEdfps)), value: u.f.INPUT },
                            { name: p.intl.string((0, r.dU)(p.t.GGlM3e, v.default["N3MRN+"])), value: u.f.OUTPUT },
                        ],
                    }),
            });
        },
    },
);
