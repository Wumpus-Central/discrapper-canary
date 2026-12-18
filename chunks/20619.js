var l = n(73153),
    r = n(127334),
    i = n(365951);
function s(e) {
    l.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", enabled: e });
}
n.d(
    t,
    {},
    {
        CS: function (e) {
            l.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", size: e });
        },
        Xu: s,
        _h: function (e) {
            l.h.dispatch({ type: "MEDIA_PIP_SETTINGS_UPDATE", position: e });
        },
        ci: function (e) {
            ((0, r.Ly)(e), i.A.shouldShowEducation() && s(!1));
        },
    },
);
