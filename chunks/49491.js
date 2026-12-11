var i = n(855986),
    r = n(501592),
    a = n(287809);
function s(e, t) {
    return null != e && !1 === t && (0, r.K)(e.contentClassification);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return s(
                e,
                (0, i.bG)([a.default], () => a.default.getCurrentUser()?.nsfwAllowed),
            );
        },
        b: s,
    },
);
