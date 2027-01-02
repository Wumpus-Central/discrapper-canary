var i = n(73153),
    r = n(127334),
    a = n(365951);
function s(e) {
    i.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", enabled: e });
}
n.d(
    t,
    {},
    {
        CS: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", size: e });
        },
        Xu: s,
        _h: function (e) {
            i.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", position: e });
        },
        ci: function (e) {
            ((0, r.Ly)(e), a.A.shouldShowEducation() && s(!1));
        },
    },
);
