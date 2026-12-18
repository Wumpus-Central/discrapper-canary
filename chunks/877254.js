(r(323874), r(14289), r(35956), r(321073));
var s = r(710834),
    n = r(78705);
function a(e) {
    if (null == e) return;
    let t = (0, n.I)(e);
    return 70 !== t.length && (0, s.vC)(t) ? t : void 0;
}
r.d(
    t,
    {},
    {
        HV: a,
        cR: function (e) {
            let t = (function (e) {
                    let t = e.link.pullRequest;
                    if (null != t)
                        try {
                            let e = new URL(t.url),
                                r = `/${t.owner}/${t.repo}/pull/${t.number}`.toLowerCase();
                            return "github.com" === e.hostname && e.pathname.toLowerCase().replace(/\/$/, "") === r
                                ? `${t.owner}/${t.repo}`.toLowerCase()
                                : void 0;
                        } catch {
                            return;
                        }
                })(e),
                r = a(e.link.pullRequest?.branch);
            if (null == t || null == r) return;
            let s = [];
            for (let t of e.previousBaseBranches ?? []) {
                let e = a(t.branch);
                null != e && s.push(e);
            }
            return { repository: t, head: r, base: a(e.link.pullRequest?.baseBranch), previousBases: s };
        },
    },
);
