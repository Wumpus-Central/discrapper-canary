var i = n(477900),
    r = n(582128),
    a = n(404938),
    s = n(150934),
    l = n(834730),
    o = n(817281),
    d = n(429913),
    c = n(143133),
    u = n(129230),
    _ = n(253400),
    E = n(652215),
    A = n(146587),
    f = n(290782);
let h = "Activity Encourages Hardware Acceleration";
n.d(
    t,
    {},
    {
        a: h,
        default: function (e) {
            let { applicationId: t, transitionState: n, onClose: I } = e,
                [p, m] = r.useState(!1),
                [g] = (0, d.A)([t]),
                T = g?.name ?? "This Activity";
            async function S() {
                let e = "temporary";
                (p &&
                    ((e = "permanent"),
                    o.Ay.updatedUnsyncedSettings({ disableActivityHardwareAccelerationPrompt: !0 })),
                    u.default.track(E.HAw.MODAL_DISMISSED, { type: h, dismiss_type: e }),
                    await I());
            }
            return (
                r.useEffect(() => {
                    u.default.track(E.HAw.OPEN_MODAL, { type: h });
                }, []),
                (0, i.jsx)(a.a, {
                    size: "md",
                    transitionState: n,
                    onClose: S,
                    "aria-label": A.intl.string(A.t.NQkK4l),
                    title: A.intl.string(A.t.NQkK4l),
                    actionBarInput: (0, i.jsx)(s.S, {
                        checked: p,
                        onChange: () => m(!p),
                        label: A.intl.string((0, c.dU)(A.t["5E9SB9"], f.default["2gSvVx"])),
                        labelType: "secondary",
                    }),
                    actions: [
                        { variant: "secondary", text: A.intl.string(A.t["Ibf5/h"]), onClick: S },
                        {
                            variant: "primary",
                            text: A.intl.string(A.t["/wlDqi"]),
                            onClick: async function () {
                                (u.default.track(E.HAw.ACTIVITY_ENABLE_HARDWARE_ACCELERATION, { application_id: t }),
                                    _.Ay.setEnableHardwareAcceleration(!0),
                                    await S());
                            },
                        },
                    ],
                    children: (0, i.jsx)(l.E, {
                        variant: "body-md/normal",
                        children: A.intl.format(A.t.B9eiaK, { applicationName: T }),
                    }),
                })
            );
        },
    },
);
