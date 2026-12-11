var d = t(477900),
    n = t(582128),
    l = t(477782),
    s = t(827343),
    c = t(723702),
    u = t(74848),
    r = t(106713),
    a = t(731854),
    o = t(146587);
t.d(
    i,
    {},
    {
        H: function (e) {
            let {
                    deviceType: i,
                    analyticsLocations: t,
                    asSubmenu: g = !1,
                    onDeviceSelect: b,
                    selectedDeviceId: f,
                    menuGroupOverrideProps: v,
                    menuItemOverrideProps: D,
                    computeMenuRadioItemOverrideProps: h,
                } = e,
                { setDevice: p, getLabel: I } = {
                    [a.oh.AUDIO_INPUT]: {
                        setDevice: s.default.setInputDevice,
                        getLabel: () => o.intl.string(o.t.ElbIXN),
                    },
                    [a.oh.AUDIO_OUTPUT]: {
                        setDevice: s.default.setOutputDevice,
                        getLabel: () => o.intl.string(o.t["6Ww0iH"]),
                    },
                    [a.oh.VIDEO_INPUT]: {
                        setDevice: s.default.setVideoDevice,
                        getLabel: () => o.intl.string(o.t.F122Gz),
                    },
                }[i],
                m = (0, u.tR)(i),
                x = (0, u.x5)(i),
                N = f ?? x.id,
                T = n.useMemo(
                    () =>
                        m.find((e) => {
                            let { id: i } = e;
                            return i === N;
                        }),
                    [m, N],
                ),
                { showDeviceFormFactorIndicators: U } = r.A.useConfig({ location: "useDeviceMenuItems" }),
                O = m.map((e) => {
                    let { prefix: n, subName: s } = (0, u.d)(e),
                        c = {};
                    if (U) {
                        let i = (0, u.d4)(e);
                        c = { leadingAccessory: { type: "icon", icon: i }, leftIcon: i };
                    }
                    return (0, d.jsx)(
                        l.iD,
                        {
                            id: `${i}-${e.id}`,
                            group: `${i}-devices`,
                            disabled: e.disabled,
                            label: n,
                            subtext: s,
                            checked: e.id === N,
                            action: () => {
                                (b?.(e.id) ?? !0) && p(e.id, { analyticsLocations: t });
                            },
                            ...h?.(e.id),
                            ...c,
                        },
                        `${i}-${e.id}`,
                    );
                });
            return g
                ? (0, d.jsx)(l.Dr, {
                      id: `${i}-devices`,
                      label: I(),
                      subtext: (function (e, i) {
                          if (!(0, c.uF)() || e.id !== a.dx || e.deviceType === a.oh.VIDEO_INPUT || e.disabled)
                              return (0, u.d)(e).prefix;
                          let t = e.windowsDeviceInterfaceFriendlyName?.trim(),
                              d =
                                  null != t && t.length > 0
                                      ? t
                                      : null != e.guid && e.guid.length > 0
                                        ? i.find((i) => i.id !== a.dx && i.guid === e.guid)?.name
                                        : void 0;
                          return null == d || 0 === d.trim().length
                              ? e.name
                              : o.intl.formatToPlainString(o.t["JbLY/A"], {
                                    defaultDeviceName: o.intl.string(o.t.n4dQ2c),
                                    deviceName: d,
                                });
                      })(T ?? x, m),
                      ...D,
                      children: O,
                  })
                : (0, d.jsx)(l.rX, { label: I(), ...v, children: O });
        },
    },
);
