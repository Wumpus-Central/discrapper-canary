var l = n(855986),
    s = n(501592),
    a = n(287809);
function i(e, t) {
    return null != e && !1 === t && (0, s.K)(e.contentClassification);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            return i(
                e,
                (0, l.bG)([a.default], () => a.default.getCurrentUser()?.nsfwAllowed),
            );
        },
        b: i,
    },
);
