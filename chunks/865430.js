var i = n(516288),
    l = n(215380),
    r = n(146587);
class a extends Error {}
n.d(
    t,
    {},
    {
        M: a,
        z: function (e, t) {
            let n = t instanceof Error ? t.message : r.intl.string(l.default.gMWZeG);
            t instanceof a && n.length > 60 ? e.showPublishBlocked(i.k.PUBLISH_FAILED, { body: n }) : e.showError(n);
        },
    },
);
