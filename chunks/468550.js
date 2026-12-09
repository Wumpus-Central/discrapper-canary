let i;
var r = n(196765),
    a = n(129230),
    s = n(53677),
    l = n(652215);
let o = (0, r.v)(() => ({
    isOpen: !1,
    openedAt: null,
    applicationId: null,
    showDiskSpaceNotice: !1,
    autoclipsBlockedForDiskSpace: !1,
    showDiskFullPopover: !1,
    largeLibraryPopover: null,
    largeLibraryPopoverShownInfo: null,
}));
function d() {
    o.setState({ showDiskFullPopover: !1 });
}
function c() {
    return o.getState().autoclipsBlockedForDiskSpace;
}
function u(e) {
    (e || (i = void 0), o.setState({ autoclipsBlockedForDiskSpace: e }));
}
function _() {
    o.setState({ isOpen: !1, openedAt: null, applicationId: null, showDiskSpaceNotice: !1 });
}
function E(e) {
    a.default.track(l.HAw.CLIPS_STORAGE_PROMPT_ACTION, {
        ...(0, s.lc)(),
        prompt_type: e,
        trigger: "free_space",
        action: "dismiss",
    });
}
n.d(
    t,
    {},
    {
        HQ: function () {
            if (!c()) return;
            let e = i ?? (0, s.lc)();
            (u(!1),
                a.default.track(l.HAw.CLIPS_AUTOCLIP_STATUS_CHANGED, {
                    ...e,
                    status: "active",
                    previous_status: "paused",
                    reason: "session_reset",
                }));
        },
        I: function () {
            let { isOpen: e, showDiskSpaceNotice: t } = o.getState();
            (e && t && E("post_session_disk_space_notice"), _());
        },
        Lg: function () {
            (o.getState().showDiskFullPopover && E("disk_full_popover"), d());
        },
        M8: function (e) {
            let { showDiskSpaceNotice: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            o.setState({ isOpen: !0, openedAt: Date.now(), applicationId: e, showDiskSpaceNotice: t });
        },
        RJ: function (e, t) {
            (c() &&
                a.default.track(l.HAw.CLIPS_AUTOCLIP_STATUS_CHANGED, {
                    ...(0, s.lc)(),
                    current_clip_session_id: e,
                    status: "active",
                    previous_status: "paused",
                    reason: "disk_space_recovered",
                    ...(null != t ? { free_bytes: t } : {}),
                }),
                u(!1),
                d());
        },
        RL: d,
        Uo: function (e) {
            o.setState({ largeLibraryPopoverShownInfo: e });
        },
        Vr: function (e) {
            o.setState({ largeLibraryPopover: e, largeLibraryPopoverShownInfo: null });
        },
        XD: function () {
            o.setState({ showDiskFullPopover: !0 });
        },
        fk: c,
        h8: function () {
            o.setState({ largeLibraryPopover: null, largeLibraryPopoverShownInfo: null });
        },
        jd: function (e, t) {
            return (
                !c() &&
                (u(!0),
                (i = { ...(0, s.lc)(), current_clip_session_id: e }),
                a.default.track(l.HAw.CLIPS_AUTOCLIP_STATUS_CHANGED, {
                    ...i,
                    status: "paused",
                    previous_status: "active",
                    reason: "disk_space",
                    ...(null != t ? { free_bytes: t } : {}),
                }),
                !0)
            );
        },
        kF: _,
        sY: o,
        zk: function (e) {
            a.default.track(l.HAw.CLIPS_STORAGE_PROMPT_SHOWN, {
                ...(0, s.lc)(),
                prompt_type: e,
                trigger: "free_space",
            });
        },
    },
);
