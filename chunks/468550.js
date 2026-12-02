let i = (0, n(196765).v)(() => ({
    isOpen: !1,
    openedAt: null,
    applicationId: null,
    showDiskSpaceNotice: !1,
    autoclipsBlockedForDiskSpace: !1,
    showDiskFullPopover: !1,
}));
n.d(
    t,
    {},
    {
        Ht: function (e) {
            i.setState({ autoclipsBlockedForDiskSpace: e });
        },
        M8: function (e) {
            let { showDiskSpaceNotice: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            i.setState({ isOpen: !0, openedAt: Date.now(), applicationId: e, showDiskSpaceNotice: t });
        },
        RL: function () {
            i.setState({ showDiskFullPopover: !1 });
        },
        XD: function () {
            i.setState({ showDiskFullPopover: !0 });
        },
        fk: function () {
            return i.getState().autoclipsBlockedForDiskSpace;
        },
        kF: function () {
            i.setState({ isOpen: !1, openedAt: null, applicationId: null, showDiskSpaceNotice: !1 });
        },
        sY: i,
    },
);
