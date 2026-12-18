a.r(t);
var l = a(477900),
    n = a(240810),
    i = a.n(n),
    r = a(192308),
    d = a(287809),
    s = a(861304);
let o = null;
a.d(
    t,
    {},
    {
        openBadgeDirectoryModal: function () {
            let {
                initialBadgeId: e,
                targetUserId: t,
                targetUsername: n,
                viewingCurrentUserBadges: c,
                stackingBehavior: u,
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            null != o && (0, r.CT)(o);
            let g = i()("badge-directory-modal");
            o = g;
            let C = d.default.getCurrentUser()?.id,
                h = null != t && t !== C && !0 !== c,
                p = { displayedUserId: h ? t : C, isSociallyNavigated: h };
            function k(e) {
                p = e;
            }
            return (0, r.mM)(
                async () => {
                    let { default: i } = await Promise.all([
                        a.e(572274),
                        a.e(258277),
                        a.e(399437),
                        a.e(90373),
                        a.e(332875),
                        a.e(571180),
                        a.e(622324),
                        a.e(887764),
                        a.e(312064),
                        a.e(643737),
                    ]).then(a.bind(a, 347392));
                    return (a) =>
                        (0, l.jsx)(i, {
                            ...a,
                            initialBadgeId: e,
                            targetUserId: t,
                            targetUsername: n,
                            viewingCurrentUserBadges: c,
                            onCloseAnalyticsContextChange: k,
                        });
                },
                {
                    modalKey: g,
                    stackingBehavior: u ?? "stack",
                    onCloseCallback: () => {
                        ((0, s.default)({ actionName: "badge_directory_closed", ...p }), o === g && (o = null));
                    },
                },
            );
        },
    },
);
