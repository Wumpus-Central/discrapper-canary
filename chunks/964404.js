var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(506774),
    l = n(73153);
n(677313);
var o = n(185928),
    d = n(355097);
n(652215);
var u = n(698279),
    c = n(627167);
n(276831);
let _ = (window.innerWidth - 240) / 2,
    E = null,
    f = {},
    A = [];
class h extends a.Ay.DeviceSettingsStore {
    static displayName = "UnsyncedUserSettingsStore";
    static persistKey = "UnsyncedUserSettingsStore";
    static migrations = [
        () => {
            let e = s.w.get("UserSettingsStore");
            return (
                s.w.remove("UserSettingsStore"),
                r().pick(
                    e,
                    "dataSavingMode",
                    "videoUploadQuality",
                    "lowQualityImageMode",
                    "useSystemTheme",
                    "expressionPickerWidth",
                    "disableVoiceChannelChangeAlert",
                    "disableHideSelfStreamAndVideoConfirmationAlert",
                    "pushUpsellDismissed",
                    "disableEmbeddedActivityPopOutAlert",
                    "disableActivityHardwareAccelerationPrompt",
                    "disableInviteWithTextChannelActivityLaunch",
                    "disableActivityHostLeftNitroUpsell",
                    "disableCallUserConfirmationPrompt",
                    "disableApplicationSubscriptionCancellationSurvey",
                    "enableAndroidChatListAnimations",
                )
            );
        },
        (e) => {
            delete e.disableVisualRefresh;
        },
        (e) => {
            if (null == e) return e;
            let {
                    allowConjurePictureInPictureOnNavigateAway: t,
                    allowVibegrationsPictureInPictureOnNavigateAway: n,
                    ...i
                } = e,
                r = t ?? n;
            return (null != r && null == i.allowConjureRunInBackground && (i.allowConjureRunInBackground = r), i);
        },
    ];
    initialize(e) {
        (f = e ?? {}).hdrDynamicRange = f.hdrDynamicRange ?? "no-limit";
    }
    getUserAgnosticState() {
        return f;
    }
    get lowQualityImageMode() {
        return f.lowQualityImageMode ?? !1;
    }
    get videoUploadQuality() {
        return f.videoUploadQuality ?? "standard";
    }
    get dataSavingMode() {
        return f.dataSavingMode ?? f.lowQualityImageMode ?? !1;
    }
    get expressionPickerWidth() {
        return f.expressionPickerWidth ?? u.wp.MIN;
    }
    get expressionPickerHeight() {
        return f.expressionPickerHeight;
    }
    get expressionSearchCollapsedSections() {
        let e = f.expressionSearchCollapsedSections;
        return Array.isArray(e) ? e : A;
    }
    get gifPickerCollapsedSections() {
        let e = f.gifPickerCollapsedSections;
        return Array.isArray(e) ? e : A;
    }
    get emojiPickerSortOrder() {
        let e = f.emojiPickerSortOrder;
        return null != e && Object.values(c.h).includes(e) ? e : c.h.DEFAULT;
    }
    get messageRequestSidebarWidth() {
        return f.messageRequestSidebarWidth ?? 650;
    }
    get threadSidebarWidth() {
        return f.threadSidebarWidth ?? 480;
    }
    get capDetailsSidebarWidth() {
        return f.capDetailsSidebarWidth;
    }
    get postSidebarWidth() {
        return f.postSidebarWidth ?? _;
    }
    get callChatSidebarWidth() {
        return f.callChatSidebarWidth ?? 480;
    }
    get stageAudienceSidebarWidth() {
        return f.stageAudienceSidebarWidth ?? 320;
    }
    get homeSidebarWidth() {
        return f.homeSidebarWidth ?? (null == E && (E = Math.max((window.innerWidth - 240) * 0.4, 480)), E);
    }
    get callHeaderHeight() {
        return f.callHeaderHeight;
    }
    get useSystemTheme() {
        return f.useSystemTheme ?? o.Q_.UNSET;
    }
    get activityPanelHeight() {
        return f.activityPanelHeight;
    }
    get disableVoiceChannelChangeAlert() {
        return f.disableVoiceChannelChangeAlert ?? !1;
    }
    get disableEmbeddedActivityPopOutAlert() {
        return f.disableEmbeddedActivityPopOutAlert ?? !1;
    }
    get disableActivityHardwareAccelerationPrompt() {
        return f.disableActivityHardwareAccelerationPrompt ?? !1;
    }
    get disableInviteWithTextChannelActivityLaunch() {
        return f.disableInviteWithTextChannelActivityLaunch ?? !1;
    }
    get disableHideSelfStreamAndVideoConfirmationAlert() {
        return f.disableHideSelfStreamAndVideoConfirmationAlert ?? !1;
    }
    get pushUpsellUserSettingsDismissed() {
        return f.pushUpsellDismissed ?? !1;
    }
    get disableActivityHostLeftNitroUpsell() {
        return f.disableActivityHostLeftNitroUpsell ?? !1;
    }
    get disableCallUserConfirmationPrompt() {
        return f.disableCallUserConfirmationPrompt ?? !1;
    }
    get disableApplicationSubscriptionCancellationSurvey() {
        return f.disableApplicationSubscriptionCancellationSurvey ?? !1;
    }
    get allowConjureRunInBackground() {
        return f.allowConjureRunInBackground ?? !0;
    }
    get darkSidebar() {
        return f.darkSidebar ?? !1;
    }
    get saveCameraUploadsToDevice() {
        return f.saveCameraUploadsToDevice ?? !0;
    }
    isVisualRefreshDisabled(e) {
        return f.disableVisualRefresh ?? e;
    }
    get listDensity() {
        return f.listDensity ?? d.YP.COZY;
    }
    get hdrDynamicRange() {
        return f.hdrDynamicRange ?? "no-limit";
    }
    get pauseSelfStreamPreviewWhenUnfocused() {
        return f.pauseSelfStreamPreviewWhenUnfocused ?? !0;
    }
    get videoBackground() {
        return f.videoBackground ?? null;
    }
}
let I = new h(l.h, {
    UNSYNCED_USER_SETTINGS_UPDATE: function (e) {
        f = { ...f, ...e.settings };
    },
    LOGOUT: function () {
        f = { useSystemTheme: f.useSystemTheme };
    },
    LOGIN_SUCCESS: function () {
        null == f && (f = {});
    },
    REGISTER_SUCCESS: function () {},
});
n.d(t, {}, { Ay: I });
