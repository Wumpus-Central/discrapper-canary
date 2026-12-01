var s = n(477900),
    l = n(582128),
    i = n(855986),
    a = n(451988),
    o = n(289873),
    r = n(738188),
    c = n(646514),
    d = n(834730),
    u = n(331322),
    m = n(143129),
    x = n(827343),
    g = n(688810),
    j = n(625841),
    p = n(74848),
    N = n(253932),
    E = n(912630),
    h = n(197777),
    A = n(988468),
    _ = n(129230),
    f = n(204050),
    I = n(652215),
    v = n(731854),
    O = n(792996),
    y = n(357063);
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    hideDeviceSelector: t = !1,
                    hideDeviceHeader: n = !1,
                    hideCameraSettingsLink: l = !1,
                    onLearnMore: a,
                    selectedBackgroundOption: o,
                    onSelectBackgroundOption: r,
                    renderCamera: c,
                    hidePreviewToggle: E = !1,
                    onCancelPreview: C,
                } = e,
                { analyticsLocations: b } = (0, g.Ay)(),
                { id: D } = (0, p.x5)(v.oh.VIDEO_INPUT),
                k = (0, i.bG)([A.Ay], () => A.Ay.isVideoAvailable()),
                S = N.bm.useSetting();
            return (0, s.jsxs)(u.B, {
                gap: 20,
                children: [
                    c(D),
                    A.Ay.isEnabled()
                        ? null
                        : (0, s.jsx)(d.E, {
                              className: y.u5,
                              color: "interactive-text-default",
                              variant: "body-sm/normal",
                              children: O.intl.format(O.t.stagfJ, { onEnableClick: () => x.default.enable(!0) }),
                          }),
                    E
                        ? null
                        : (0, s.jsx)(m.d, {
                              label: O.intl.string(O.t["3Ppr1h"]),
                              description: O.intl.string(O.t.WNbX4O),
                              checked: S,
                              onChange: (e) => {
                                  (N.bm.updateSetting(e),
                                      _.default.track(I.HAw.UPDATE_USER_SETTINGS_LOCAL, { always_preview_video: e }));
                              },
                          }),
                    !t &&
                        (0, s.jsx)(j.U, {
                            label: n ? void 0 : O.intl.string(O.t.FsQ3OR),
                            helperText:
                                !l && (0, f.p)()
                                    ? O.intl.format(O.t.aJYgRt, {
                                          onCameraSettingsClick: () => {
                                              (C?.(),
                                                  window.open((0, f.i)(D)),
                                                  _.default.track(I.HAw.SYSTEM_CAMERA_SETTINGS_OPENED, {
                                                      location_stack: b,
                                                  }));
                                          },
                                      })
                                    : void 0,
                            deviceType: v.oh.VIDEO_INPUT,
                            location: "CameraSettings",
                            isDisabled: !k,
                        }),
                    (0, s.jsx)(h.A, {
                        className: y.Jp,
                        onLearnMore: a,
                        selectedBackgroundOption: o,
                        onSelectBackgroundOption: r,
                        currentDeviceId: D,
                    }),
                ],
            });
        },
        eK: function () {
            return (0, i.bG)([E.A], () => E.A.videoBackgroundPreviewUnavailable)
                ? (0, s.jsxs)("div", {
                      className: y.AJ,
                      children: [
                          (0, s.jsx)(r.WarningIcon, { color: c.A.colors.STATUS_WARNING_BACKGROUND, size: "lg" }),
                          (0, s.jsx)(d.E, {
                              color: "text-overlay-light",
                              variant: "body-sm/medium",
                              children: O.intl.string(O.t["8n9gj5"]),
                          }),
                      ],
                  })
                : null;
        },
        kE: function () {
            let [e, t] = l.useState(!1),
                n = (0, i.bG)([A.Ay], () => A.Ay.isMediaFilterSettingLoading());
            return (l.useEffect(() => {
                let e = new a.Ep();
                return (
                    n
                        ? e.start(150, () => {
                              t(!0);
                          })
                        : (e.stop(), t(!1)),
                    () => e.stop()
                );
            }, [n]),
            e)
                ? (0, s.jsx)("div", { className: y.mB, children: (0, s.jsx)(o.y, {}) })
                : null;
        },
    },
);
