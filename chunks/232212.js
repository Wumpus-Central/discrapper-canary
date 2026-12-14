var l = n(582128),
    i = n(554146),
    r = n(849738),
    s = n(826673),
    a = n(263775),
    o = n(123741),
    u = n(49999);
let c = { bypassNewUserCheck: !0 };
n.d(
    t,
    {},
    {
        $u: function () {
            for (let e of [i.M.DEFAULT_NITRO_SOUNDS_COACHMARK, i.M.DEFAULT_NITRO_SOUNDS_SUGGESTED_POPOVER])
                (0, s.Dr)(e, { dismissAction: u.i.INDIRECT_ACTION });
        },
        Ay: function (e, t) {
            let n,
                r =
                    ((n = (0, s.HX)(i.M.DEFAULT_NITRO_SOUNDS_COACHMARK, c)),
                    t &&
                        (function (e, t) {
                            switch (e) {
                                case o.XQ.PICKER_CAROUSEL:
                                    return !0;
                                case o.XQ.ACTION_BAR:
                                    return t;
                                case o.XQ.QUICK_ACCESS_TAKEOVER:
                                    return !0;
                                case o.XQ.OFF:
                                    return !1;
                            }
                        })(e, n)),
                [u, d] = (0, a.kn)(r ? [i.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW] : [], { bypassAutoDismiss: !0 }),
                [h, f] = l.useState(!1);
            return [
                null != u && !h,
                l.useCallback(
                    (e, t) => {
                        (f(!0), d(e, t));
                    },
                    [d],
                ),
            ];
        },
        PU: function () {
            (0, r.dD)(i.M.DEFAULT_NITRO_SOUNDS_COACHMARK) &&
                (0, s.Dr)(i.M.DEFAULT_NITRO_SOUNDS_COACHMARK, { dismissAction: u.i.USER_DISMISS });
        },
        Ru: function () {
            (0, s.Dr)(i.M.DEFAULT_NITRO_SOUNDS_CAROUSEL_PREVIEW, { dismissAction: u.i.INDIRECT_ACTION });
        },
    },
);
